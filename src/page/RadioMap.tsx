import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { StationLocation } from "@/lib/types";
import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Pause, Play } from "lucide-react";
import { useAudio } from "@/contexts/audioContext";

const RadioMap = () => {
  const { track, setTrack, sound, playing, setLoadingAudio } = useAudio();
  const [data, setData] = useState<StationLocation[]>([]);
  const [loading, setLoading] = useState(false);

  const handlePlay = () => {
    setLoadingAudio(true);
    sound?.play();
  };

  const handleSetTrack = (prop: StationLocation) => {
    setLoadingAudio(true);
    setTrack(prop as any);
  };

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://de1.api.radio-browser.info/json/stations/search?has_geo_info=true&limit=500&hidebroken=true")
      .then((res) => { setData(res.data); })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {/* Hero header */}
      <div className="pt-2 pb-4">
        <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">Explore</p>
        <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight mb-2">
          Radio Map
        </h1>
        <p className="text-muted-foreground text-lg">Explore 500+ live stations worldwide</p>
      </div>

      {/* Map container */}
      <div className="rounded-2xl overflow-hidden border border-border shadow-xl">
        {loading ? (
          <div className="h-[450px] md:h-[600px] flex flex-col items-center justify-center gap-3 bg-card">
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
            <p className="text-muted-foreground text-sm">Loading map data...</p>
          </div>
        ) : (
          <MapContainer
            style={{ height: 500 }}
            className="h-[450px] md:h-[600px]"
            center={[50, 50]}
            zoom={2}
            minZoom={2}
            maxZoom={19}
            maxBounds={[[-85.06, -180], [85.06, 180]]}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MarkerClusterGroup>
              {data?.map((item, index) => (
                <Marker key={index} position={[item.geo_lat, item.geo_long]}>
                  <Popup>
                    <div className="flex flex-col justify-center items-center w-40 gap-1 text-center">
                      <img src={item.favicon} className="w-full" alt="" />
                      <h1 className="font-semibold">{item.name}</h1>
                      <h1>{item.country}</h1>
                      {track?.url === item.url ? (
                        playing ? (
                          <Button onClick={() => sound?.pause()} className="shadow-lg p-3 h-auto w-auto rounded-full">
                            <Pause className=" " />
                          </Button>
                        ) : (
                          <Button onClick={handlePlay} className="shadow-lg p-3 h-auto w-auto rounded-full">
                            <Play className=" " />
                          </Button>
                        )
                      ) : (
                        <Button onClick={() => handleSetTrack(item)} className="shadow-lg p-3 h-auto w-auto rounded-full">
                          <Play className=" " />
                        </Button>
                      )}
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MarkerClusterGroup>
          </MapContainer>
        )}
      </div>
    </div>
  );
};

export default RadioMap;
