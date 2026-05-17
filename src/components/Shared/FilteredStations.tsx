import { Station } from "@/lib/types";
import { SkeletonCard } from "./SkeletonCard";
import HorizontalCard from "./HorizontalCard";
import { Radio } from "lucide-react";

const FilteredStations = ({
  stations,
  loading,
}: {
  stations: Station[];
  loading: boolean;
}) => {
  if (!loading && stations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <div className="bg-secondary rounded-full p-6">
          <Radio className="h-10 w-10 text-muted-foreground" />
        </div>
        <div>
          <h3 className="font-semibold text-lg text-foreground mb-1">No stations found</h3>
          <p className="text-muted-foreground text-sm">Try a different search or filter</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {!loading && stations.length > 0 && (
        <p className="text-sm text-muted-foreground mb-4">
          {stations.length} station{stations.length !== 1 ? "s" : ""}
        </p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
        {loading ? (
          <>
            {Array.from({ length: 12 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </>
        ) : (
          stations.map((station, i) => (
            <HorizontalCard key={i} station={station} />
          ))
        )}
      </div>
    </div>
  );
};

export default FilteredStations;
