import { Menu, Tv } from "lucide-react";
import { useNav } from "@/contexts/navContext";
import { useTheme } from "@/contexts/theme-provider";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileTopBar = () => {
  const { setOpen } = useNav();
  const { theme, setTheme } = useTheme();

  return (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-card/95 backdrop-blur-xl border-b border-border sticky top-0 z-30">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        className="text-foreground"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-2">
        <div className="bg-primary p-1 rounded-lg">
          <Tv className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold text-sm text-foreground">GDL Live TV</span>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="text-foreground"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
    </header>
  );
};

export default MobileTopBar;
