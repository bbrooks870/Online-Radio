import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { CountrySelection, LanguageSelection, Station } from "@/lib/types";
import FilteredStations from "@/components/Shared/FilteredStations";
import { SelectCountry } from "@/components/Browse/SelectCountry";
import { SelectLanguage } from "@/components/Browse/SelectLanguage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useAudio } from "@/contexts/audioContext";

const Browse = () => {
  const [stations, setStations] = useState<Station[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [countries, setCountries] = useState<CountrySelection[]>([]);
  const [languages, setLanguages] = useState<LanguageSelection[]>([]);
  const [loading, setLoading] = useState(false);

  const { setLikedStations } = useAudio();
  const ref = useRef("");

  const makeSearch = () => {
    setSelectedName(ref.current);
    setSelectedCountry(null);
    setSelectedLanguage(null);
  };

  useEffect(() => {
    setLoading(true);

    const liked = localStorage.getItem("liked");
    setLikedStations(liked ? JSON.parse(liked) : []);

    if (selectedCountry) {
      axios
        .get(`https://de1.api.radio-browser.info/json/stations/bycountrycodeexact/${selectedCountry}?limit=100`)
        .then((res) => { setStations(res.data); })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    } else if (selectedLanguage) {
      axios
        .get(`https://de1.api.radio-browser.info/json/stations/bylanguage/${selectedLanguage}?limit=100`)
        .then((res) => { setStations(res.data); })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    } else if (selectedName) {
      axios
        .get(`https://de1.api.radio-browser.info/json/stations/search?name=${selectedName}`)
        .then((res) => { setStations(res.data); })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    } else {
      axios
        .get("https://de1.api.radio-browser.info/json/stations/topvote/100")
        .then((res) => { setStations(res.data); })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }

    axios.get("https://de1.api.radio-browser.info/json/countries").then((res) => { setCountries(res.data); }).catch((err) => console.log(err));
    axios.get("https://de1.api.radio-browser.info/json/languages?hidebroken=true&limit=100&reverse=true&order=stationcount").then((res) => { setLanguages(res.data); }).catch((err) => console.log(err));
  }, [selectedCountry, selectedLanguage, selectedName]);

  return (
    <div className="flex flex-col gap-6">
      {/* Hero header */}
      <div className="pt-2 pb-4">
        <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">GDL Live TV</p>
        <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight mb-2">
          Discover Live Radio
        </h1>
        <p className="text-muted-foreground text-lg">Stream from 30,000+ stations worldwide</p>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border pb-4 -mx-4 md:-mx-6 lg:-mx-8 px-4 md:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3 items-center">
          <SelectCountry
            data={countries}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
            setSelectedLanguage={setSelectedLanguage}
          />
          <SelectLanguage
            data={languages}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            setSelectedCountry={setSelectedCountry}
          />
          <div className="flex min-w-[240px] flex-1 max-w-sm">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                className="pl-9 rounded-r-none border-r-0 focus-visible:ring-0"
                placeholder="Search by name..."
                onChange={(e) => (ref.current = e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && makeSearch()}
                type="text"
              />
            </div>
            <Button className="rounded-l-none" onClick={makeSearch}>
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Station grid */}
      <FilteredStations stations={stations} loading={loading} />
    </div>
  );
};

export default Browse;
