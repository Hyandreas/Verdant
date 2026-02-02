import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sprout, 
  Sun, 
  CloudRain, 
  Snowflake, 
  Wind, 
  Bug,
  Zap,
  Heart,
  Trophy,
  Sparkles,
  TreePine,
  Calendar
} from "lucide-react";
import type { TimelineEvent } from "@shared/schema";

interface StoryTimelineProps {
  events: TimelineEvent[];
  treeName: string;
  timeHorizonMonths: number;
}

const eventIcons: Record<string, typeof Sprout> = {
  drought: Sun,
  heatwave: Zap,
  frost: Snowflake,
  storm: Wind,
  pest: Bug,
  human_damage: Heart,
  planting: Sprout,
  milestone: Trophy,
  recovery: Sparkles,
};

const eventEmoji: Record<string, string> = {
  drought: "Dry Spell",
  heatwave: "Heat Wave",
  frost: "Cold Snap",
  storm: "Storm Damage",
  pest: "Pest Attack",
  human_damage: "Accident",
  planting: "Planted",
  milestone: "Milestone",
  recovery: "Recovery",
};

function generateStoryEvents(events: TimelineEvent[], treeName: string, timeHorizonMonths: number): StoryEvent[] {
  const storyEvents: StoryEvent[] = [];
  
  storyEvents.push({
    month: 0,
    type: "planting",
    title: `${treeName} Begins Their Journey`,
    description: `A new sapling is planted, full of potential and ready to grow.`,
    impact: "positive",
    icon: Sprout,
  });

  const years = Math.floor(timeHorizonMonths / 12);
  
  if (years >= 1) {
    storyEvents.push({
      month: 12,
      type: "milestone",
      title: "First Birthday",
      description: `${treeName} celebrates their first year! Root system is establishing.`,
      impact: "positive",
      icon: Trophy,
    });
  }
  
  if (years >= 5) {
    storyEvents.push({
      month: 60,
      type: "milestone",
      title: "Five Years Strong",
      description: `${treeName} is now well-established and providing shade to neighbors.`,
      impact: "positive",
      icon: TreePine,
    });
  }
  
  if (years >= 10) {
    storyEvents.push({
      month: 120,
      type: "milestone",
      title: "A Decade of Growth",
      description: `${treeName} has become a landmark, supporting local wildlife.`,
      impact: "positive",
      icon: Sparkles,
    });
  }

  events.forEach((event, index) => {
    const eventType = (event.event || event.type).split("_")[0];
    storyEvents.push({
      month: event.month,
      type: eventType,
      title: getEventTitle(event, treeName, index),
      description: getEventDescription(event, treeName),
      impact: event.survived !== false ? "survived" : "negative",
      icon: eventIcons[eventType] || Sun,
      damagePercent: event.damagePercent,
      survived: event.survived,
    });
    
    if (event.survived !== false && (event.damagePercent || 0) > 20) {
      storyEvents.push({
        month: event.month + 1,
        type: "recovery",
        title: `${treeName} Bounces Back`,
        description: `After the ${eventEmoji[eventType]?.toLowerCase() || "challenge"}, ${treeName} shows resilience and begins to recover.`,
        impact: "positive",
        icon: Sparkles,
      });
    }
  });

  return storyEvents.sort((a, b) => a.month - b.month);
}

interface StoryEvent {
  month: number;
  type: string;
  title: string;
  description: string;
  impact: "positive" | "negative" | "survived";
  icon: typeof Sprout;
  damagePercent?: number;
  survived?: boolean;
}

function getEventTitle(event: TimelineEvent, treeName: string, index: number): string {
  const eventType = (event.event || event.type).split("_")[0];
  const titles: Record<string, string[]> = {
    drought: [`${treeName} Faces a Dry Summer`, `The Great Drought`, `Water Becomes Scarce`],
    heatwave: [`Scorching Heat Arrives`, `${treeName} Endures the Heat`, `Record High Temperatures`],
    frost: [`An Unexpected Freeze`, `Winter's Bite`, `${treeName} Faces the Cold`],
    storm: [`Storm Strikes`, `Wind and Rain Batter ${treeName}`, `Nature's Fury`],
    pest: [`Unwanted Visitors`, `${treeName} Fights Back`, `The Bug Battle`],
    human_damage: [`An Unfortunate Accident`, `${treeName} Gets Hurt`, `Close Call`],
  };
  
  const options = titles[eventType] || [`${treeName} Faces a Challenge`];
  return options[index % options.length];
}

function getEventDescription(event: TimelineEvent, treeName: string): string {
  const eventType = (event.event || event.type).split("_")[0];
  const damage = event.damagePercent || 0;
  const survived = event.survived !== false;
  
  const descriptions: Record<string, (survived: boolean, damage: number) => string> = {
    drought: (s, d) => s 
      ? `${treeName} weathered a period of low rainfall, losing ${d}% vitality but holding strong.`
      : `The prolonged drought proved too much. ${treeName} couldn't find enough water.`,
    heatwave: (s, d) => s
      ? `Temperatures soared, but ${treeName} managed to cope with ${d}% stress damage.`
      : `The extreme heat was too intense. ${treeName} suffered fatal heat stress.`,
    frost: (s, d) => s
      ? `A surprise frost nipped at ${treeName}'s leaves, causing ${d}% damage.`
      : `The cold was too severe. ${treeName} couldn't survive the freeze.`,
    storm: (s, d) => s
      ? `High winds bent but didn't break ${treeName}, resulting in ${d}% branch damage.`
      : `The storm's fury was too great. ${treeName} was toppled.`,
    pest: (s, d) => s
      ? `Insects attacked, but ${treeName} fought back, sustaining ${d}% leaf damage.`
      : `The pest infestation overwhelmed ${treeName}'s defenses.`,
    human_damage: (s, d) => s
      ? `An accident caused ${d}% damage to ${treeName}'s bark, but they persevered.`
      : `The damage was too severe for ${treeName} to recover.`,
  };
  
  const getDesc = descriptions[eventType];
  return getDesc ? getDesc(survived, damage) : `${treeName} faced a challenge.`;
}

export function StoryTimeline({ events, treeName, timeHorizonMonths }: StoryTimelineProps) {
  const storyEvents = generateStoryEvents(events, treeName, timeHorizonMonths);
  
  const formatMonth = (month: number): string => {
    if (month === 0) return "Day 1";
    if (month < 12) return `Month ${month}`;
    const years = Math.floor(month / 12);
    const months = month % 12;
    if (months === 0) return `Year ${years}`;
    return `Year ${years}, Month ${months}`;
  };

  const getImpactStyles = (impact: string) => {
    switch (impact) {
      case "positive":
        return "border-l-emerald-500 bg-emerald-50 dark:bg-emerald-950/30";
      case "survived":
        return "border-l-amber-500 bg-amber-50 dark:bg-amber-950/30";
      case "negative":
        return "border-l-red-500 bg-red-50 dark:bg-red-950/30";
      default:
        return "border-l-muted";
    }
  };

  const getIconColor = (impact: string) => {
    switch (impact) {
      case "positive":
        return "text-emerald-600 dark:text-emerald-400";
      case "survived":
        return "text-amber-600 dark:text-amber-400";
      case "negative":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card data-testid="story-timeline">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          {treeName}'s Story
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-4">
          {storyEvents.map((event, index) => {
            const Icon = event.icon;
            return (
              <div 
                key={`${event.type}-${event.month}-${index}`}
                className={`relative pl-4 border-l-4 rounded-r-lg p-4 transition-all hover:translate-x-1 ${getImpactStyles(event.impact)}`}
                data-testid={`story-event-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full bg-background shadow-sm ${getIconColor(event.impact)}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge variant="outline" className="text-xs">
                        {formatMonth(event.month)}
                      </Badge>
                      {event.survived !== undefined && (
                        <Badge 
                          variant={event.survived ? "secondary" : "destructive"}
                          className="text-xs"
                        >
                          {event.survived ? "Survived" : "Fatal"}
                        </Badge>
                      )}
                      {event.damagePercent !== undefined && event.survived && (
                        <Badge variant="outline" className="text-xs">
                          -{event.damagePercent}% health
                        </Badge>
                      )}
                    </div>
                    <h4 className="font-semibold text-foreground">{event.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
