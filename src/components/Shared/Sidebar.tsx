import { useNav } from "@/contexts/navContext";
import { BoomBox, FolderHeart, Globe2, Moon, Sun, Tv, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Switch } from "../ui/switch";
import { useTheme } from "../../contexts/theme-provider";
import { Button } from "../ui/button";

const links = [
  { name: "Browse", path: "/", icon: <BoomBox className="h-5 w-5" /> },
  { name: "Radio Map", path: "/radio-map", icon: <Globe2 className="h-5 w-5" /> },
  { name: "Favorites", path: "/favorites", icon: <FolderHeart className="h-5 w-5" /> },
];

const Sidebar = () => {
  const { open, setOpen } = useNav();
  const { setTheme, theme } = useTheme();

  return (
    <>
      {/* Backdrop overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 w-64
          bg-card/98 backdrop-blur-xl border-r border-border
          flex flex-col
          transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0 lg:z-auto
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/30">
              <Tv className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base text-foreground leading-tight">GDL Live TV</h1>
              <p className="text-xs text-muted-foreground leading-tight">by Watchtvs</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            className="lg:hidden text-muted-foreground hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary/15 text-primary border-l-2 border-primary pl-[14px]"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`
                  }
                >
                  {link.icon}
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer: theme toggle + credit */}
        <div className="border-t border-border px-5 py-4">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sun className="h-4 w-4 text-muted-foreground" />
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(state) => setTheme(state ? "dark" : "light")}
            />
            <Moon className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Powered by Watchtvs
          </p>
        </div>
      </aside>

      {/* Mobile bottom navigation bar */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-xl border-t border-border flex items-center justify-around lg:hidden z-40">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`
            }
          >
            {link.icon}
            <span className="text-[10px] font-medium">{link.name}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
