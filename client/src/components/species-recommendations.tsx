import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TreePine, Sparkles, Check } from "lucide-react";
import type { SpeciesRecommendation } from "@shared/schema";

interface SpeciesRecommendationsProps {
  recommendations: SpeciesRecommendation[];
  onSelect: (speciesId: string) => void;
  onClose: () => void;
}

const growthRateColors = {
  slow: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  medium: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  fast: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
};

export function SpeciesRecommendations({ recommendations, onSelect, onClose }: SpeciesRecommendationsProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="p-2 rounded-full bg-primary/10">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Top 3 Recommended Species</CardTitle>
          <p className="text-muted-foreground">
            Based on your location's climate and site conditions
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {recommendations.map((rec, index) => (
            <Card 
              key={rec.species.id} 
              className="hover-elevate cursor-pointer transition-shadow"
              onClick={() => onSelect(rec.species.id)}
              data-testid={`recommendation-${rec.species.id}`}
            >
              <CardContent className="pt-4">
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    index === 0 ? "bg-amber-100 dark:bg-amber-900" : 
                    index === 1 ? "bg-gray-100 dark:bg-gray-800" :
                    "bg-orange-100 dark:bg-orange-900"
                  }`}>
                    <span className={`font-bold ${
                      index === 0 ? "text-amber-600 dark:text-amber-400" :
                      index === 1 ? "text-gray-600 dark:text-gray-400" :
                      "text-orange-600 dark:text-orange-400"
                    }`}>
                      #{index + 1}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <TreePine className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-foreground">
                        {rec.species.commonName}
                      </h3>
                      <Badge variant="outline" className={growthRateColors[rec.species.growthRate]}>
                        {rec.species.growthRate}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground italic mb-2">
                      {rec.species.scientificName}
                    </p>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {rec.species.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {rec.reasons.map((reason, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          <Check className="h-3 w-3 mr-1" />
                          {reason}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Match score: </span>
                        <span className={`font-semibold ${
                          rec.score >= 0.8 ? "text-emerald-600 dark:text-emerald-400" :
                          rec.score >= 0.6 ? "text-blue-600 dark:text-blue-400" :
                          "text-amber-600 dark:text-amber-400"
                        }`}>
                          {Math.round(rec.score * 100)}%
                        </span>
                      </div>
                      <Button size="sm" data-testid={`button-select-${rec.species.id}`}>
                        Select This Species
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <div className="pt-4 flex justify-center">
            <Button variant="outline" onClick={onClose} data-testid="button-close-recommendations">
              Choose Manually Instead
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
