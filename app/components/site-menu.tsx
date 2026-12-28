import { Menu } from "@base-ui/react/menu";
import { Menu as MenuIcon } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../data/projects";

export function SiteMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger className="menu-trigger">
        <MenuIcon aria-hidden size={18} />
        Projects
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8}>
          <Menu.Popup className="menu-popup">
            {projects.map(({ slug, title }) => (
              <Menu.LinkItem
                key={slug}
                className="menu-item"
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
