import FilteredStations from "@/components/Shared/FilteredStations";
import { Button } from "@/components/ui/button";
import { useAudio } from "@/contexts/audioContext";
import { Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

const Favorites = () => {
  const { likedStations } = useAudio();

  return (
    <div className="flex flex-col gap-6">
      {/* Hero header */}
      <div className="pt-2 pb-4">
        <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">My Collection</p>
        <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight mb-2">
          Your Favorites
        </h1>
        <p className="text-muted-foreground text-lg">Stations you love, always at hand</p>
      </div>

      {likedStations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-6 text-center">
          <div className="bg-secondary rounded-full p-8">
            <Heart className="h-12 w-12 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">Start browsing and heart the stations you love</p>
            {/* Button asChild renders the Radix Slot which merges button styles onto NavLink's <a> - correct pattern for navigation CTAs */}
            <Button asChild>
              <NavLink to="/">Browse Stations</NavLink>
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground -mt-4">
            {likedStations.length} saved station{likedStations.length !== 1 ? "s" : ""}
          </p>
          <FilteredStations stations={likedStations} loading={false} />
        </>
      )}
    </div>
  );
};

export default Favorites;
