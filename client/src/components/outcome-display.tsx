import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TreeDeciduous, 
  Leaf, 
  AlertTriangle, 
  Skull,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import type { OutcomeStatus, SimulationResult } from "@shared/schema";

interface OutcomeDisplayProps {
  result: SimulationResult;
}

const statusConfig: Record<OutcomeStatus, {
  label: string;
  description: string;
  icon: typeof TreeDeciduous;
  color: string;
  bgColor: string;
  progressColor: string;
}> = {
  thriving: {
    label: "Thriving",
    description: "Your tree is expected to grow vigorously and reach its full potential!",
    icon: TreeDeciduous,
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-950",
    progressColor: "bg-emerald-500",
  },
  surviving: {
    label: "Surviving",
    description: "Your tree should survive but may not reach optimal growth.",
    icon: Leaf,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    progressColor: "bg-blue-500",
  },
  struggling: {
    label: "Struggling",
    description: "This tree may face significant challenges in this location.",
    icon: AlertTriangle,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-950",
    progressColor: "bg-amber-500",
  },
  dead: {
    label: "Not Viable",
    description: "This tree is unlikely to survive long-term in this location.",
    icon: Skull,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-950",
    progressColor: "bg-red-500",
  },
};

export function OutcomeDisplay({ result }: OutcomeDisplayProps) {
  const config = statusConfig[result.status];
  const Icon = config.icon;
  const survivalPercent = Math.round(result.survivalProbability * 100);
  const bandLow = Math.round(result.survivalBand.low * 100);
  const bandHigh = Math.round(result.survivalBand.high * 100);

  return (
    <Card className={`${config.bgColor} border-0`}>
      <CardContent className="pt-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className={`p-4 rounded-full ${config.bgColor} border-2 border-current ${config.color}`}>
            <Icon className={`h-12 w-12 ${config.color}`} />
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <h2 className={`text-3xl font-bold ${config.color}`}>
                {config.label}
              </h2>
              <Badge variant="secondary" className="text-sm">
                {result.speciesName}
              </Badge>
            </div>
            <p className="text-muted-foreground">
              {config.description}
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-2">
            <div className="text-center sm:text-right">
              <p className="text-sm text-muted-foreground mb-1">Survival Probability</p>
              <p className={`text-4xl font-bold ${config.color}`}>
                {survivalPercent}%
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingDown className="h-4 w-4" />
              <span>{bandLow}%</span>
              <span>—</span>
              <span>{bandHigh}%</span>
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Location Suitability</span>
            <span className="font-medium">{Math.round(result.suitabilityScore * 100)}%</span>
          </div>
          <Progress 
            value={result.suitabilityScore * 100} 
            className="h-2"
          />
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-border/50">
            <ClimateMatchItem 
              label="Winter Hardiness" 
              value={result.climateMatch.winterHardiness} 
            />
            <ClimateMatchItem 
              label="Summer Tolerance" 
              value={result.climateMatch.summerTolerance} 
            />
            <ClimateMatchItem 
              label="Precipitation" 
              value={result.climateMatch.precipitationMatch} 
            />
            <ClimateMatchItem 
              label="Planting Season" 
              value={result.climateMatch.plantingSeasonMatch} 
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ClimateMatchItem({ label, value }: { label: string; value: number }) {
  const percent = Math.round(value * 100);
  const getColor = () => {
    if (percent >= 80) return "text-emerald-600 dark:text-emerald-400";
    if (percent >= 60) return "text-blue-600 dark:text-blue-400";
    if (percent >= 40) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <div className="text-center">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={`text-lg font-semibold ${getColor()}`}>{percent}%</p>
    </div>
  );
}
