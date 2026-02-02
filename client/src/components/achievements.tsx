import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Sprout, 
  TreePine, 
  Shield, 
  Droplets, 
  Sun,
  Snowflake,
  Heart,
  Star,
  Zap
} from "lucide-react";
import type { SimulationResult, TimelineEvent, OutcomeStatus } from "@shared/schema";

interface AchievementsProps {
  result: SimulationResult;
  timeHorizonMonths: number;
  treeName: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: typeof Trophy;
  earned: boolean;
  rarity: "common" | "rare" | "epic" | "legendary";
}

function calculateAchievements(
  result: SimulationResult, 
  timeHorizonMonths: number,
  treeName: string
): Achievement[] {
  const events = result.timelineEvents;
  const status = result.status;
  const survivalProb = result.survivalProbability;
  const years = Math.floor(timeHorizonMonths / 12);

  const achievements: Achievement[] = [
    {
      id: "first_steps",
      title: "First Steps",
      description: "Successfully planted a tree",
      icon: Sprout,
      earned: true,
      rarity: "common",
    },
    {
      id: "survivor",
      title: "Survivor",
      description: "Tree survived at least one adverse event",
      icon: Shield,
      earned: events.some(e => e.survived === true),
      rarity: "common",
    },
    {
      id: "drought_resistant",
      title: "Drought Resistant",
      description: "Survived a drought event",
      icon: Droplets,
      earned: events.some(e => (e.event || e.type).includes("drought") && e.survived === true),
      rarity: "rare",
    },
    {
      id: "heat_warrior",
      title: "Heat Warrior",
      description: "Survived a heatwave",
      icon: Sun,
      earned: events.some(e => (e.event || e.type).includes("heatwave") && e.survived === true),
      rarity: "rare",
    },
    {
      id: "frost_fighter",
      title: "Frost Fighter",
      description: "Survived a frost event",
      icon: Snowflake,
      earned: events.some(e => (e.event || e.type).includes("frost") && e.survived === true),
      rarity: "rare",
    },
    {
      id: "battle_scarred",
      title: "Battle Scarred",
      description: "Survived 3+ adverse events",
      icon: Zap,
      earned: events.filter(e => e.survived === true).length >= 3,
      rarity: "epic",
    },
    {
      id: "decade_strong",
      title: "Decade Strong",
      description: "Simulated 10+ years of growth",
      icon: TreePine,
      earned: years >= 10,
      rarity: "epic",
    },
    {
      id: "thriving_spirit",
      title: "Thriving Spirit",
      description: "Achieved 'Thriving' status",
      icon: Star,
      earned: status === "thriving",
      rarity: "legendary",
    },
    {
      id: "perfect_match",
      title: "Perfect Match",
      description: "90%+ survival probability",
      icon: Heart,
      earned: survivalProb >= 0.9,
      rarity: "legendary",
    },
    {
      id: "unstoppable",
      title: "Unstoppable",
      description: "100% survival in all simulation runs",
      icon: Trophy,
      earned: survivalProb >= 0.99,
      rarity: "legendary",
    },
  ];

  return achievements;
}

const rarityColors: Record<string, string> = {
  common: "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600",
  rare: "bg-blue-50 dark:bg-blue-950 border-blue-300 dark:border-blue-700",
  epic: "bg-purple-50 dark:bg-purple-950 border-purple-300 dark:border-purple-700",
  legendary: "bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-700",
};

const rarityTextColors: Record<string, string> = {
  common: "text-slate-600 dark:text-slate-400",
  rare: "text-blue-600 dark:text-blue-400",
  epic: "text-purple-600 dark:text-purple-400",
  legendary: "text-amber-600 dark:text-amber-400",
};

const rarityBadgeVariants: Record<string, "secondary" | "default" | "outline"> = {
  common: "secondary",
  rare: "outline",
  epic: "outline",
  legendary: "default",
};

export function Achievements({ result, timeHorizonMonths, treeName }: AchievementsProps) {
  const achievements = calculateAchievements(result, timeHorizonMonths, treeName);
  const earnedCount = achievements.filter(a => a.earned).length;
  const totalCount = achievements.length;

  return (
    <Card data-testid="achievements-panel">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            Achievements
          </span>
          <Badge variant="secondary" className="text-sm">
            {earnedCount}/{totalCount}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.id}
                className={`relative p-3 rounded-lg border-2 text-center transition-all ${
                  achievement.earned 
                    ? `${rarityColors[achievement.rarity]} hover:scale-105` 
                    : "bg-muted/30 border-muted opacity-50 grayscale"
                }`}
                data-testid={`achievement-${achievement.id}`}
              >
                <div className={`mx-auto mb-2 ${achievement.earned ? rarityTextColors[achievement.rarity] : "text-muted-foreground"}`}>
                  <Icon className="h-8 w-8 mx-auto" />
                </div>
                <p className="text-xs font-semibold truncate">{achievement.title}</p>
                {achievement.earned && (
                  <Badge 
                    variant={rarityBadgeVariants[achievement.rarity]}
                    className="mt-2 text-[10px] capitalize"
                  >
                    {achievement.rarity}
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
