import type { ComponentProps } from "react";
import type { PageId } from "../types/navigation";
import { pagePath } from "../utils/routes";

type SiteLinkProps = Omit<ComponentProps<"a">, "href" | "onClick"> & {
  page: PageId;
  symptomId?: string | null;
  onNavigate?: () => void;
};

export function SiteLink({ page, symptomId, onNavigate, ...props }: SiteLinkProps) {
  return (
    <a {...props} href={`./${pagePath(page, symptomId)}`} onClick={event => {
      if (!onNavigate || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigate();
    }} />
  );
}
