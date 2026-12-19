"""Local editorial workflow. No audio or transcripts go into the web build."""
import argparse
import re
import subprocess
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1] / ".cache" / "denkfabrik"
FEED = "https://denkfabrik-medizin.podigee.io/feed/mp3"
MW = "/Applications/MacWhisper.app/Contents/MacOS/mw"


def fetch(url, path):
    if urlparse(url).hostname not in {
        "denkfabrik-medizin.podigee.io", "anchor.fm", "traffic.megaphone.fm"
    }:
        raise ValueError("Unbekannter Feed-Host")
    temp = path.with_suffix(".part")
    subprocess.run(["curl", "--proto", "=https", "--proto-redir", "=https",
                    "-fsSL", "--max-time", "240", "--retry", "2",
                    "-o", str(temp), url], check=True)
    temp.replace(path)


def episodes(refresh=False):
    ROOT.mkdir(parents=True, exist_ok=True)
    feed = ROOT / "feed.xml"
    if refresh or not feed.is_file():
        fetch(FEED, feed)
    result = {}
    for item in ElementTree.parse(feed).findall("channel/item"):
        title = item.findtext("title")
        match = re.match(r"Folge (\d+):", title)
        if not match and title != "Das erwartet euch bei Denkfabrik Medizin":
            raise ValueError(title)
        number = int(match[1]) if match else 0
        if number in result:
            raise ValueError(f"Doppelte Folge {number}")
        result[number] = item
    return result


def check_audio(audio, item):
    duration = float(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "csv=p=0", str(audio)
    ]))
    expected = sum(int(t) * 60**i for i, t in
                   enumerate(reversed(item.findtext("{*}duration").split(":"))))
    if duration < expected * .95:
        raise ValueError(f"Unvollständige Aufnahme: {duration} von {expected} s")
    return duration


def check_transcript(path, duration):
    # Compare against the actual audio, not the RSS duration (variable intros).
    ends = re.findall(r"--> (\d+):(\d\d):(\d\d),\d{3}", path.read_text(encoding="utf-8"))
    if not ends:
        raise ValueError(f"Keine SRT-Zeitmarken in {path}")
    h, m, s = map(int, ends[-1])
    end = h * 3600 + m * 60 + s
    if abs(duration - end) > max(30, duration * .02):
        raise ValueError(f"Transkriptende {end} s, Audio {duration} s: {path}")


def process(number, item, model, check_only):
    audio = ROOT / f"{number:02}.mp3"
    transcript = audio.with_suffix(".srt")
    if not check_only and not audio.exists():
        pending = audio.with_suffix(".pending.mp3")
        fetch(item.find("enclosure").attrib["url"], pending)
        check_audio(pending, item)
        pending.replace(audio)
    duration = check_audio(audio, item)
    if check_only or transcript.exists():
        check_transcript(transcript, duration)
        return
    partial = audio.with_suffix(".partial.srt")
    subprocess.run([MW, "transcribe", "--model", model, "--language", "de",
                    "--no-speakers", "--format", "srt", "--overwrite",
                    "-o", str(partial), str(audio)], check=True)
    check_transcript(partial, duration)
    partial.replace(transcript)
    print(number, "OK", round(duration), transcript.stat().st_size, flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--refresh", action="store_true", help="RSS-Feed neu laden")
    mode.add_argument("--check", action="store_true", help="Nur lokale Dateien prüfen")
    parser.add_argument("numbers", type=int, nargs="*")
    args = parser.parse_args()
    if args.check and not (ROOT / "feed.xml").is_file():
        parser.error("Kein lokaler RSS-Feed vorhanden")
    items = episodes(args.refresh)
    if not items or not set(args.numbers).issubset(items):
        parser.error("Leerer Feed oder unbekannte Folge")
    failed = []
    for n in args.numbers or sorted(items):
        try:
            process(n, items[n], "parakeet-pro:nvidia_parakeet-v3", args.check)
        except (OSError, ValueError, subprocess.CalledProcessError) as error:
            print(n, error, flush=True)
            failed.append(n)
            if not args.check and len(failed) == 3:
                break
    if failed:
        raise SystemExit(f"Abgebrochen, bitte prüfen: {failed}")
    print(f"{len(args.numbers or items)} Aufnahmen und Transkriptenden geprüft.")
