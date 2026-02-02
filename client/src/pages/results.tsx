import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { AnimatedTree } from "@/components/animated-tree";
import { OutcomeDisplay } from "@/components/outcome-display";
import { GrowthChart } from "@/components/growth-chart";
import { RisksCarePlan } from "@/components/risks-care-plan";
import { EducationTab } from "@/components/education-tab";
import { VisualStory } from "@/components/visual-story";
import { Achievements } from "@/components/achievements";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TreePine, 
  ArrowLeft, 
  BarChart3, 
  Shield, 
  BookOpen,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  History,
  Play,
  AlertTriangle,
  CheckCircle,
  Info
} from "lucide-react";
import type { SimulationResult, SimulationInput, SpeciesProfile } from "@shared/schema";
import { speciesProfiles } from "@/lib/species-data";

export default function Results() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [input, setInput] = useState<SimulationInput | null>(null);
  const [showReveal, setShowReveal] = useState(true);

  useEffect(() => {
    const storedResult = sessionStorage.getItem("simulationResult");
    const storedInput = sessionStorage.getItem("simulationInput");
    
    if (storedResult) {
      try {
        setResult(JSON.parse(storedResult));
      } catch {
        setLocation("/");
      }
    } else {
      setLocation("/");
    }

    if (storedInput) {
      try {
        setInput(JSON.parse(storedInput));
      } catch {
      }
    }

    const timer = setTimeout(() => setShowReveal(false), 3000);
    return () => clearTimeout(timer);
  }, [setLocation]);

  if (!result) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-green-50 to-emerald-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <TreePine className="h-12 w-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-4 animate-pulse" />
          <p className="text-slate-600 dark:text-slate-400">Loading results...</p>
        </div>
      </div>
    );
  }

  const formatTimeHorizon = (months: number): string => {
    if (months < 12) return `${months} month${months > 1 ? "s" : ""}`;
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (remainingMonths === 0) return `${years} year${years > 1 ? "s" : ""}`;
    return `${years} year${years > 1 ? "s" : ""}, ${remainingMonths} month${remainingMonths > 1 ? "s" : ""}`;
  };

  const treeName = result.treeName || result.speciesName;
  const species = speciesProfiles.find((s: SpeciesProfile) => s.commonName === result.speciesName);
  const maxHeight = species?.maxHeightFt || 50;

  const getOutcomeText = () => {
    switch (result.status) {
      case "thriving": return "Thriving";
      case "surviving": return "Surviving";
      case "struggling": return "Struggling";
      case "dead": return "Did Not Survive";
    }
  };

  const getOutcomeIcon = () => {
    switch (result.status) {
      case "thriving": return <CheckCircle className="h-6 w-6" />;
      case "surviving": return <Info className="h-6 w-6" />;
      case "struggling": return <AlertTriangle className="h-6 w-6" />;
      case "dead": return <AlertTriangle className="h-6 w-6" />;
    }
  };

  const getOutcomeColors = () => {
    switch (result.status) {
      case "thriving": return "bg-emerald-500 dark:bg-emerald-600";
      case "surviving": return "bg-blue-500 dark:bg-blue-600";
      case "struggling": return "bg-amber-500 dark:bg-amber-600";
      case "dead": return "bg-red-500 dark:bg-red-600";
    }
  };

  const getOutcomeMessage = () => {
    switch (result.status) {
      case "thriving": 
        return "Great choices! The species matches the climate and care level supports healthy growth.";
      case "surviving": 
        return "The tree is holding on, but conditions aren't optimal. Consider what could improve.";
      case "struggling": 
        return "Something isn't right. Review the risks below to understand what's causing stress.";
      case "dead": 
        return "The conditions were too challenging for this species. See what went wrong below.";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-green-50 to-emerald-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <header className="sticky top-0 z-50 border-b border-emerald-200 dark:border-emerald-800 bg-white/80 dark:bg-slate-900/90 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-slate-600 dark:text-slate-400 hover:bg-emerald-100 dark:hover:bg-emerald-900" data-testid="button-back">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900 rounded-full">
                <TreePine className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-emerald-800 dark:text-emerald-200">
                  {treeName}'s Results
                </h1>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 tracking-wide">Simulation Outcome</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900" data-testid="link-new-game">
                <Play className="h-4 w-4 mr-1.5" />
                New Scenario
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className={`relative overflow-hidden ${getOutcomeColors()} rounded-xl p-6 text-white transition-all duration-1000 ${showReveal ? 'scale-[1.01]' : 'scale-100'}`}>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              <AnimatedTree
                status={result.status}
                heightMeters={(result.finalHeightFt || 10) * 0.3048}
                canopyMeters={(result.finalCanopyFt || 5) * 0.3048}
                maxHeight={maxHeight * 0.3048}
                treeName={treeName}
                speciesName={result.speciesName}
                animate={showReveal}
              />
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  {getOutcomeIcon()}
                  <h2 className="text-2xl md:text-3xl font-bold" data-testid="text-outcome-status">
                    {getOutcomeText()}
                  </h2>
                </div>
                
                <p className="text-white/90 text-sm mb-4 max-w-md">
                  {getOutcomeMessage()}
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-4">
                  <Badge variant="secondary" className="text-sm px-3 py-0.5 bg-white/20 hover:bg-white/30 border border-white/30">
                    {Math.round(result.survivalProbability * 100)}% Survival
                  </Badge>
                  <Badge variant="outline" className="text-sm px-3 py-0.5 border-white/40 text-white">
                    {result.speciesName}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/10 rounded-lg p-2.5 border border-white/20">
                    <p className="text-white/70 text-xs">Final Height</p>
                    <p className="text-xl font-semibold">{(result.finalHeightFt || 10).toFixed(1)} ft</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2.5 border border-white/20">
                    <p className="text-white/70 text-xs">Canopy Spread</p>
                    <p className="text-xl font-semibold">{(result.finalCanopyFt || 5).toFixed(1)} ft</p>
                  </div>
                </div>
              </div>
            </div>

            {showReveal && result.status === "thriving" && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute animate-ping"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: "1.5s",
                    }}
                  >
                    <Sparkles className="h-3 w-3 text-yellow-200" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {input && (
            <Card className="bg-white dark:bg-slate-800 border-emerald-200 dark:border-emerald-900">
              <CardContent className="pt-4 pb-4">
                <div className="flex flex-wrap gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-slate-500 dark:text-slate-400">Location:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {result.locationName || `${input.latitude.toFixed(2)}, ${input.longitude.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-slate-500 dark:text-slate-400">Planted:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {new Date(input.plantingDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-slate-500 dark:text-slate-400">Horizon:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {formatTimeHorizon(input.timeHorizonMonths)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Achievements 
            result={result} 
            timeHorizonMonths={input?.timeHorizonMonths || 60} 
            treeName={treeName}
          />

          <Tabs defaultValue="story" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-4 bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-900 rounded-lg">
              <TabsTrigger value="story" className="flex items-center gap-1.5 text-xs rounded-lg" data-testid="tab-story">
                <History className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Timeline</span>
              </TabsTrigger>
              <TabsTrigger value="growth" className="flex items-center gap-1.5 text-xs rounded-lg" data-testid="tab-growth">
                <BarChart3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Growth</span>
              </TabsTrigger>
              <TabsTrigger value="risks" className="flex items-center gap-1.5 text-xs rounded-lg" data-testid="tab-risks">
                <Shield className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Risks</span>
              </TabsTrigger>
              <TabsTrigger value="education" className="flex items-center gap-1.5 text-xs rounded-lg" data-testid="tab-education">
                <BookOpen className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Learn</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="story">
              <VisualStory 
                events={result.timelineEvents}
                treeName={treeName}
                timeHorizonMonths={input?.timeHorizonMonths || 60}
              />
            </TabsContent>

            <TabsContent value="growth">
              <GrowthChart 
                data={result.growthSeries} 
                timeHorizonMonths={input?.timeHorizonMonths || 60} 
              />
            </TabsContent>

            <TabsContent value="risks">
              <RisksCarePlan 
                risks={result.topRisks}
                carePlan={result.carePlan}
                timelineEvents={result.timelineEvents}
              />
            </TabsContent>

            <TabsContent value="education">
              <EducationTab result={result} />
            </TabsContent>
          </Tabs>

          <OutcomeDisplay result={result} />

          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
            <div className="flex gap-3">
              <Info className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <div>
                <h4 className="font-medium text-amber-800 dark:text-amber-200 text-sm">What did you learn?</h4>
                <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                  {result.status === "thriving" 
                    ? "This scenario shows what happens when species selection matches climate and proper care is provided."
                    : "Try adjusting the species, location, or care level to see how outcomes change. Small differences can have big impacts."}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Link href="/">
              <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white" data-testid="button-new-simulation">
                <Play className="mr-2 h-4 w-4" />
                Try Different Conditions
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" className="w-full sm:w-auto border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300" data-testid="button-learn-more">
                <BookOpen className="mr-2 h-4 w-4" />
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
