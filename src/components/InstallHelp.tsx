import { useEffect, useRef } from "react";
import { Download, X } from "lucide-react";
import { mountInstallHelp } from "../installHelp";

export function InstallHelp() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => mountInstallHelp(root.current!), []);

  return (
    <div className="install-help" data-tool="piav" hidden ref={root}>
      <button type="button" className="install-open" aria-haspopup="dialog">
        <Download size={18} aria-hidden /> Als App speichern
      </button>
      <button type="button" className="install-hide" aria-label="Hinweis ausblenden" title="Hinweis ausblenden">
        <X size={18} aria-hidden />
      </button>
    </div>
  );
}
