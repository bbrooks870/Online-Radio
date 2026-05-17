import { Station } from "@/lib/types";
import { Play, Heart, Pause } from "lucide-react";
import { Button } from "../ui/button";
import { useAudio } from "@/contexts/audioContext";
import { useEffect, useState } from "react";

const HorizontalCard = ({ station }: { station: Station }) => {
  const {
    track,
    setTrack,
    sound,
    playing,
    likedStations,
    handleLike,
    setLoadingAudio,
  } = useAudio();
  const [isLiked, setIsLiked] = useState(false);

  const handlePlay = () => {
    setLoadingAudio(true);
    sound?.play();
  };

  const handleSetTrack = () => {
    setLoadingAudio(true);
    setTrack(station);
  };

  useEffect(() => {
    if (likedStations.find((liked) => liked.stationuuid === station.stationuuid)) {
      setIsLiked(true);
    } else {
      setIsLiked(false);
    }
  }, [likedStations, station]);

  const fallbackImage = "https://img.freepik.com/premium-vector/radio-music-neon-sign-brick-wall-background-vector_118419-3950.jpg";
  const stationImage = station.favicon || fallbackImage;
  const tags = station.tags.split(",").filter(Boolean).slice(0, 3);
  const isActive = track?.url === station.url;
  const isPlaying = isActive && playing;

  return (
    <div
      className={`group relative bg-card border rounded-2xl overflow-hidden transition-all duration-300 animate-fade-in
        ${isActive
          ? "border-primary shadow-md shadow-primary/20"
          : "border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
        }
      `}
    >
      {/* Station image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          src={stationImage}
          alt={station.name}
          onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* LIVE badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1">
          <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide">
            LIVE
          </span>
        </div>

        {/* Like button - top right of image */}
        <button
          onClick={() => handleLike(station)}
          className={`absolute top-2 right-2 h-8 w-8 rounded-full flex items-center justify-center transition-all duration-200
            ${isLiked
              ? "bg-red-500/90 text-white"
              : "bg-black/40 backdrop-blur-sm text-white/70 hover:bg-black/60 hover:text-white"
            }
          `}
          aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`h-4 w-4 ${isLiked ? "fill-white" : ""}`} />
        </button>

        {/* Now playing indicator */}
        {isPlaying && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-primary/90 backdrop-blur-sm rounded-full px-2 py-0.5">
            <span className="h-1.5 w-1.5 bg-white rounded-full animate-pulse-ring" />
            <span className="text-white text-[10px] font-bold">NOW PLAYING</span>
          </div>
        )}

        {/* Play/pause overlay on hover */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200
          ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
        `}>
          {isActive ? (
            isPlaying ? (
              <Button
                onClick={() => sound?.pause()}
                className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white shadow-xl"
                variant="unstyled"
              >
                <Pause className="h-5 w-5" />
              </Button>
            ) : (
              <Button
                onClick={handlePlay}
                className="h-12 w-12 rounded-full bg-primary/90 backdrop-blur-md hover:bg-primary text-white shadow-xl"
                variant="unstyled"
              >
                <Play className="h-5 w-5" />
              </Button>
            )
          ) : (
            <Button
              onClick={handleSetTrack}
              className="h-12 w-12 rounded-full bg-primary/90 backdrop-blur-md hover:bg-primary text-white shadow-xl"
              variant="unstyled"
            >
              <Play className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Card content */}
      <div className="p-3">
        <h3 className="font-semibold text-sm text-foreground truncate leading-tight mb-0.5">{station.name}</h3>
        <p className="text-xs text-muted-foreground truncate mb-2">
          {[station.country, station.language].filter(Boolean).join(" · ")}
        </p>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5 rounded-full font-medium"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HorizontalCard;
