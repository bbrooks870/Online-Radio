import { useAudio } from "@/contexts/audioContext";
import { Button } from "../ui/button";
import { Heart, Loader2, Pause, Play, Radio } from "lucide-react";
import VolumeControl from "./VolumeControl";
import TimerControl from "./TimerControl";
import { useEffect, useState } from "react";

const Player = () => {
  const {
    sound,
    playing,
    track,
    handleLike,
    likedStations,
    loadingAudio,
    setLoadingAudio,
  } = useAudio();

  const [isLiked, setIsLiked] = useState(false);

  const handlePlay = () => {
    setLoadingAudio(true);
    sound?.play();
  };

  useEffect(() => {
    if (likedStations.find((liked) => liked.stationuuid === track?.stationuuid)) {
      setIsLiked(true);
    } else {
      setIsLiked(false);
    }
  }, [likedStations, track]);

  const fallbackImage = "https://img.freepik.com/premium-vector/radio-music-neon-sign-brick-wall-background-vector_118419-3950.jpg";

  return (
    <div className="border-t border-border bg-card/95 backdrop-blur-xl flex-shrink-0 mb-16 lg:mb-0">
      {sound ? (
        <div className="flex items-center gap-3 px-3 py-3 md:px-6 md:py-4 h-20 md:h-24">
          {/* Station info - left */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="relative flex-shrink-0">
              <img
                className={`h-10 w-10 md:h-12 md:w-12 rounded-full object-cover object-center shadow-lg ${playing ? "animate-spin-slow" : ""}`}
                src={track?.favicon ? track.favicon : fallbackImage}
                alt="Station"
                onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
              />
              {playing && (
                <span className="absolute -top-0.5 -right-0.5 h-3 w-3 bg-primary rounded-full border-2 border-card animate-pulse-ring" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-semibold text-sm md:text-base text-foreground truncate leading-tight">{track?.name}</h2>
              <p className="text-xs text-muted-foreground truncate">{track?.country}</p>
            </div>
          </div>

          {/* Play/Pause - center on desktop, right on mobile */}
          <div className="flex items-center gap-2">
            {playing ? (
              <Button
                className="h-10 w-10 md:h-12 md:w-12 rounded-full shadow-lg shadow-primary/25 flex-shrink-0"
                onClick={() => sound?.pause()}
                variant="outline"
              >
                <Pause className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            ) : (
              <Button
                className="h-10 w-10 md:h-12 md:w-12 rounded-full shadow-lg shadow-primary/25 flex-shrink-0"
                onClick={handlePlay}
                variant="default"
              >
                {loadingAudio ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Play className="h-4 w-4 md:h-5 md:w-5" />
                )}
              </Button>
            )}
          </div>

          {/* Controls - right */}
          <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
            {/* Volume and timer controls are desktop-only; mobile users rely on device hardware volume */}
            <div className="hidden md:flex items-center gap-1">
              <VolumeControl />
              <TimerControl />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => track && handleLike(track)}
              className={`text-muted-foreground hover:text-red-500 transition-all ${isLiked ? "text-red-500" : ""}`}
              aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart className={`h-5 w-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-3 px-4 py-5 h-16 md:h-20">
          <Radio className="h-5 w-5 text-muted-foreground animate-pulse" />
          <p className="text-muted-foreground text-sm">Select a station to start listening</p>
        </div>
      )}
    </div>
  );
};

export default Player;
