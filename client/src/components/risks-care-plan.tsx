import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Shield,
  Droplets,
  Thermometer,
  Bug,
  Wind,
  Snowflake,
  Sun
} from "lucide-react";
import type { Risk, CarePlanItem, TimelineEvent } from "@shared/schema";

interface RisksCarePlanProps {
  risks: Risk[];
  carePlan: CarePlanItem[];
  timelineEvents: TimelineEvent[];
}

const riskLevelColors = {
  low: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  medium: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const importanceColors = {
  required: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  recommended: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  optional: "bg-muted text-muted-foreground",
};

const eventIcons: Record<string, typeof Droplets> = {
  drought: Droplets,
  heatwave: Thermometer,
  frost: Snowflake,
  pest: Bug,
  storm: Wind,
  damage: AlertTriangle,
  sun: Sun,
};

function formatMonth(month: number): string {
  const years = Math.floor(month / 12);
  const months = month % 12;
  if (years === 0) return `Month ${month}`;
  if (months === 0) return `Year ${years}`;
  return `Year ${years}, Month ${months}`;
}

export function RisksCarePlan({ risks, carePlan, timelineEvents }: RisksCarePlanProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Shield className="h-5 w-5 text-primary" />
            Top Risks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {risks.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No significant risks identified for this tree in this location.
            </p>
          ) : (
            risks.map((risk, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                <AlertTriangle className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                  risk.level === "high" ? "text-red-500" :
                  risk.level === "medium" ? "text-amber-500" : "text-emerald-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-medium text-foreground">{risk.name}</span>
                    <Badge variant="outline" className={riskLevelColors[risk.level]}>
                      {risk.level}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{risk.description}</p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Care Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {carePlan.map((item, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
              <Clock className="h-5 w-5 mt-0.5 text-muted-foreground flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-medium text-foreground">{item.task}</span>
                  <Badge variant="outline" className={importanceColors[item.importance]}>
                    {item.importance}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{item.description}</p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium">Frequency:</span> {item.frequency}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {timelineEvents.length > 0 && (
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5 text-primary" />
              Simulated Event Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-4">
                {timelineEvents.slice(0, 10).map((event, index) => {
                  const IconComponent = eventIcons[event.type] || AlertTriangle;
                  return (
                    <div key={index} className="relative pl-10">
                      <div className={`absolute left-2 w-5 h-5 rounded-full flex items-center justify-center ${
                        event.severity === "high" ? "bg-red-100 dark:bg-red-900" :
                        event.severity === "medium" ? "bg-amber-100 dark:bg-amber-900" :
                        "bg-muted"
                      }`}>
                        <IconComponent className={`h-3 w-3 ${
                          event.severity === "high" ? "text-red-600 dark:text-red-400" :
                          event.severity === "medium" ? "text-amber-600 dark:text-amber-400" :
                          "text-muted-foreground"
                        }`} />
                      </div>
                      <div className="bg-muted/50 rounded-md p-3">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-xs text-muted-foreground font-medium">
                            {formatMonth(event.month)}
                          </span>
                          <Badge variant="outline" className={riskLevelColors[event.severity]}>
                            {event.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-foreground">{event.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            {timelineEvents.length > 10 && (
              <p className="text-sm text-muted-foreground mt-4 text-center">
                + {timelineEvents.length - 10} more events in the simulation
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
