import { Menu } from "@base-ui/react/menu";
import { Menu as MenuIcon } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../data/projects";

export function SiteMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger className="inline-flex min-h-11 items-center gap-2 border px-3">
        <MenuIcon aria-hidden size={18} />
        Projects
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8}>
          <Menu.Popup className="border bg-page text-ink">
            {projects.map(({ slug, title }) => (
              <Menu.LinkItem
                key={slug}
                className="block px-4 py-3 data-highlighted:bg-highlight data-highlighted:text-highlight-ink"
                closeOnClick
                render={<Link to={`/projects/${slug}`} />}
              >
                {title}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
