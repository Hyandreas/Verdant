import { speciesProfiles } from "@/lib/species-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TreePine, Sparkles, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SpeciesSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const growthRateColors = {
  slow: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  medium: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  fast: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
};

export function SpeciesSelector({ value, onChange }: SpeciesSelectorProps) {
  const selectedSpecies = speciesProfiles.find((s) => s.id === value);

  return (
    <div className="space-y-4">
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger data-testid="select-species" className="w-full">
          <SelectValue placeholder="Select a tree species..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="recommend" data-testid="option-recommend">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-medium">Recommend best 3 for my location</span>
            </div>
          </SelectItem>
          {speciesProfiles.map((species) => (
            <SelectItem key={species.id} value={species.id} data-testid={`option-species-${species.id}`}>
              <div className="flex items-center gap-2">
                <TreePine className="h-4 w-4 text-primary" />
                <span>{species.commonName}</span>
                <span className="text-muted-foreground text-xs italic">
                  ({species.scientificName})
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {selectedSpecies && (
        <Card className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-semibold text-foreground">{selectedSpecies.commonName}</h4>
                <Badge variant="outline" className={growthRateColors[selectedSpecies.growthRate]}>
                  {selectedSpecies.growthRate} growth
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground italic mb-2">
                {selectedSpecies.scientificName}
              </p>
              <p className="text-sm text-muted-foreground">
                {selectedSpecies.description}
              </p>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="p-1 rounded-full hover-elevate cursor-help">
                  <Info className="h-4 w-4 text-muted-foreground" />
                </div>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <div className="space-y-2 text-sm">
                  <p><strong>Max height:</strong> {selectedSpecies.maxHeightFt} ft</p>
                  <p><strong>Max canopy:</strong> {selectedSpecies.maxCanopyFt} ft</p>
                  <p><strong>Temperature range:</strong> {selectedSpecies.minTempF}°F to {selectedSpecies.maxTempF}°F</p>
                  <p><strong>Native to:</strong> {selectedSpecies.nativeRegions.join(", ")}</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </div>
          
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-16 text-muted-foreground">Drought:</div>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: `${selectedSpecies.droughtTolerance * 100}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 text-muted-foreground">Flooding:</div>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${selectedSpecies.floodTolerance * 100}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 text-muted-foreground">Salt:</div>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gray-500 rounded-full"
                  style={{ width: `${selectedSpecies.saltTolerance * 100}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 text-muted-foreground">Shade:</div>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${selectedSpecies.shadeTolerance * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>
      )}

      {value === "recommend" && (
        <Card className="p-4 border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="h-5 w-5" />
            <p className="text-sm font-medium">
              We'll analyze your location's climate and recommend the 3 best-suited species.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
