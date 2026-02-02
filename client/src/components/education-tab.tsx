import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Info, 
  Thermometer, 
  Droplets, 
  Calendar, 
  Heart,
  TreePine,
  Lightbulb,
  AlertTriangle
} from "lucide-react";
import type { SimulationResult } from "@shared/schema";

interface EducationTabProps {
  result: SimulationResult;
}

export function EducationTab({ result }: EducationTabProps) {
  return (
    <div className="space-y-6">
      <Alert className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950">
        <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <AlertTitle className="text-amber-800 dark:text-amber-200">Educational Simulation</AlertTitle>
        <AlertDescription className="text-amber-700 dark:text-amber-300">
          This is an approximate educational simulation based on general tree biology and climate data. 
          Actual tree survival depends on many local factors including soil conditions, microclimate, 
          pests, and care quality. Always consult local arborists and nurseries for specific planting advice.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Lightbulb className="h-5 w-5 text-primary" />
            How This Simulation Works
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p className="text-muted-foreground">
            TreeSim combines location-based climate data with species-specific tolerance profiles 
            to estimate how well a tree might perform over time. The simulation considers:
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <FactorCard
          icon={Thermometer}
          title="Temperature Extremes"
          matchValue={result.climateMatch.winterHardiness}
          description="We analyze winter minimum and summer maximum temperatures for your location and compare them against the species' known tolerance range."
          details={[
            "Winter hardiness zones help predict cold survival",
            "Summer heat can stress trees through evaporation",
            "Extreme temperature events (frost, heatwaves) cause acute damage"
          ]}
        />

        <FactorCard
          icon={Droplets}
          title="Precipitation & Water"
          matchValue={result.climateMatch.precipitationMatch}
          description="Annual rainfall patterns are compared to the tree's water needs. Both too little and too much water can stress trees."
          details={[
            "Drought tolerance varies widely between species",
            "Some trees thrive in wet soils while others rot",
            "Seasonal rainfall patterns matter for establishment"
          ]}
        />

        <FactorCard
          icon={Calendar}
          title="Planting Season"
          matchValue={result.climateMatch.plantingSeasonMatch}
          description="When you plant affects early survival. Trees planted in optimal seasons have time to establish roots before stress periods."
          details={[
            "Fall planting allows root growth before winter",
            "Spring planting gives summer growth but risks drought stress",
            "Avoid planting during extreme heat or cold"
          ]}
        />

        <FactorCard
          icon={Heart}
          title="Care Level"
          matchValue={result.suitabilityScore}
          description="Your chosen care level significantly impacts early survival. Young trees need consistent water and protection."
          details={[
            "Regular watering is critical for the first 2-3 years",
            "Mulching reduces water loss and temperature extremes",
            "Proper pruning and pest monitoring improve long-term health"
          ]}
        />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <TreePine className="h-5 w-5 text-primary" />
            Understanding the Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="outcome">
              <AccordionTrigger>What do the outcome statuses mean?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p><strong className="text-foreground">Thriving:</strong> The tree is well-suited to this location and should reach its full growth potential with appropriate care.</p>
                <p><strong className="text-foreground">Surviving:</strong> The tree can grow here but may not reach its full potential. Some stress factors exist.</p>
                <p><strong className="text-foreground">Struggling:</strong> Significant challenges exist. The tree may survive but will likely face ongoing stress.</p>
                <p><strong className="text-foreground">Not Viable:</strong> This species is poorly matched to this location. Consider a different species.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="probability">
              <AccordionTrigger>How is survival probability calculated?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>We run a Monte Carlo simulation with randomized weather events and stochastic factors. The survival probability represents the percentage of simulated scenarios where the tree survives to the end of your time horizon.</p>
                <p>The probability band shows the range of outcomes across our simulations, accounting for natural variability in weather and other factors.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="growth">
              <AccordionTrigger>How accurate are the growth projections?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>Growth projections use logistic curves based on species maximum sizes and typical growth rates. Actual growth varies based on:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Soil fertility and drainage</li>
                  <li>Competition from nearby plants</li>
                  <li>Pest and disease pressure</li>
                  <li>Actual weather conditions</li>
                  <li>Quality of care provided</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="events">
              <AccordionTrigger>What are simulated events?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>The timeline shows random events that occurred in one simulation run. These represent realistic challenges trees face:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong className="text-foreground">Drought:</strong> Extended periods without adequate rainfall</li>
                  <li><strong className="text-foreground">Heatwave:</strong> Extreme summer temperatures causing stress</li>
                  <li><strong className="text-foreground">Frost:</strong> Unexpected cold snaps that damage tissue</li>
                  <li><strong className="text-foreground">Pest/Disease:</strong> Insect or pathogen attacks</li>
                  <li><strong className="text-foreground">Storm:</strong> Wind or ice damage</li>
                  <li><strong className="text-foreground">Human damage:</strong> Rare accidents like vehicle strikes</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="data">
              <AccordionTrigger>Where does the climate data come from?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>Climate data is fetched from Open-Meteo, a free weather API that provides historical averages. We use:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Monthly average temperatures</li>
                  <li>Winter minimum and summer maximum temperatures</li>
                  <li>Annual precipitation totals</li>
                </ul>
                <p>This data represents typical conditions but doesn't account for year-to-year variability or microclimate effects.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Info className="h-5 w-5 text-primary" />
            Tips for Success
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <TipItem>
            Choose native or well-adapted species for your region whenever possible.
          </TipItem>
          <TipItem>
            Water deeply and consistently for the first 2-3 years after planting.
          </TipItem>
          <TipItem>
            Apply 2-4 inches of mulch around the base, keeping it away from the trunk.
          </TipItem>
          <TipItem>
            Plant at the right time of year—fall is often ideal in many climates.
          </TipItem>
          <TipItem>
            Protect young trees from lawn mowers, string trimmers, and animal damage.
          </TipItem>
          <TipItem>
            Consult local extension services for species recommendations specific to your area.
          </TipItem>
        </CardContent>
      </Card>
    </div>
  );
}

function FactorCard({ 
  icon: Icon, 
  title, 
  matchValue, 
  description, 
  details 
}: { 
  icon: typeof Thermometer; 
  title: string; 
  matchValue: number; 
  description: string;
  details: string[];
}) {
  const percent = Math.round(matchValue * 100);
  const getColor = () => {
    if (percent >= 80) return "text-emerald-600 dark:text-emerald-400";
    if (percent >= 60) return "text-blue-600 dark:text-blue-400";
    if (percent >= 40) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Icon className="h-5 w-5 text-primary" />
            {title}
          </CardTitle>
          <span className={`text-lg font-bold ${getColor()}`}>{percent}%</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{description}</p>
        <ul className="text-xs text-muted-foreground space-y-1">
          {details.map((detail, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              {detail}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function TipItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 p-2 rounded-md hover-elevate">
      <span className="text-primary font-bold">✓</span>
      <p className="text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
