import { Link } from "wouter";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { 
  TreePine, 
  Play, 
  Thermometer, 
  Droplets, 
  Sun, 
  Wind,
  BookOpen,
  AlertTriangle,
  CheckCircle,
  Info,
  BarChart3,
  MapPin
} from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-green-50 to-emerald-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <header className="sticky top-0 z-50 border-b border-emerald-200 dark:border-emerald-800 bg-white/80 dark:bg-slate-900/90 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900 rounded-full">
              <TreePine className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-emerald-800 dark:text-emerald-200">
                TreeSim
              </h1>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 tracking-wide hidden sm:block">Understanding Tree Growth</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900" data-testid="link-game">
                <Play className="h-4 w-4 mr-1.5" />
                Try Simulator
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-3">
              The Science of Tree Survival
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Understanding why trees thrive or fail helps us make better planting decisions 
              and protect our urban forests for future generations.
            </p>
          </div>

          <div className="bg-emerald-600 dark:bg-emerald-800 text-white rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-lg mb-2">Why This Matters</h2>
                <p className="text-emerald-100 text-sm leading-relaxed">
                  Up to 50% of newly planted urban trees die within the first 5 years due to poor 
                  species selection, inadequate care, or unsuitable site conditions. Each failed tree 
                  represents wasted resources and lost environmental benefits. Learning what trees 
                  need helps us break this cycle.
                </p>
              </div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-500" />
              Factor 1: Location & Climate
            </h2>
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-emerald-900 p-5">
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                The USDA Hardiness Zone Map divides regions by minimum winter temperatures. 
                Planting a tree outside its hardiness zone is the most common cause of tree death.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <Thermometer className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Cold Hardiness</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Trees have a minimum temperature they can survive. Zone 5 trees die in Zone 3 winters.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <Sun className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Heat Tolerance</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Some species cannot handle prolonged heat. Urban heat islands make this worse.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Droplets className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Water Needs</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Drought-tolerant trees fail in wet soil. Water-loving trees struggle in dry climates.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <Wind className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Microclimate</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Buildings, pavement, and wind patterns create local conditions different from regional averages.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <TreePine className="h-5 w-5 text-emerald-500" />
              Factor 2: Species Selection
            </h2>
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-emerald-900 p-5">
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                "Right tree, right place" is the foundation of successful tree planting. 
                Each species has evolved for specific conditions.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Native species are adapted to local conditions</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">They've evolved with local pests, diseases, and climate patterns</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Match size to available space</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">A tree that outgrows its space becomes a liability, not an asset</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-slate-700 dark:text-slate-300">Avoid overplanting single species</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Monocultures are vulnerable to diseases (like Dutch Elm disease)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Droplets className="h-5 w-5 text-cyan-500" />
              Factor 3: Care & Establishment
            </h2>
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-emerald-900 p-5">
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                The first 2-3 years after planting are critical. Trees need consistent care 
                until their root systems establish.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-2 px-3 font-semibold text-slate-700 dark:text-slate-300">Care Level</th>
                      <th className="text-left py-2 px-3 font-semibold text-slate-700 dark:text-slate-300">What It Means</th>
                      <th className="text-left py-2 px-3 font-semibold text-slate-700 dark:text-slate-300">Survival Rate</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-600 dark:text-slate-400">
                    <tr className="border-b border-slate-100 dark:border-slate-800">
                      <td className="py-2.5 px-3 font-medium text-red-600 dark:text-red-400">Neglected</td>
                      <td className="py-2.5 px-3">No watering after planting</td>
                      <td className="py-2.5 px-3">50-60%</td>
                    </tr>
                    <tr className="border-b border-slate-100 dark:border-slate-800">
                      <td className="py-2.5 px-3 font-medium text-amber-600 dark:text-amber-400">Basic</td>
                      <td className="py-2.5 px-3">Weekly watering first year</td>
                      <td className="py-2.5 px-3">75-85%</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium text-emerald-600 dark:text-emerald-400">Ideal</td>
                      <td className="py-2.5 px-3">Watering + mulching + monitoring</td>
                      <td className="py-2.5 px-3">90-95%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-indigo-500" />
              Understanding Growth Patterns
            </h2>
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-emerald-900 p-5">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-700 dark:text-slate-300">Trees grow in an S-curve pattern</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      Slow at first while establishing roots, fastest in middle age, slowing as they mature. 
                      Most height gain happens in the first third of a tree's life.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-700 dark:text-slate-300">Stress reduces growth rates</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      Drought, poor soil, disease, and climate mismatch all slow growth. 
                      A stressed tree may grow 50% slower than one in ideal conditions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-700 dark:text-slate-300">Survival vs thriving are different</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      A tree can survive for years while being stressed. Surviving trees provide 
                      fewer benefits (shade, air quality, habitat) than thriving ones.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8 bg-slate-100 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-slate-500" />
              Data Sources
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-slate-400">+</span>
                <span><strong className="text-slate-700 dark:text-slate-300">Climate:</strong> Open-Meteo API with ERA5 reanalysis data</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400">+</span>
                <span><strong className="text-slate-700 dark:text-slate-300">Species:</strong> USDA Plant Database, Arbor Day Foundation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400">+</span>
                <span><strong className="text-slate-700 dark:text-slate-300">Growth Models:</strong> Forest Inventory and Analysis (FIA) data</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400">+</span>
                <span><strong className="text-slate-700 dark:text-slate-300">Geocoding:</strong> OpenStreetMap Nominatim</span>
              </li>
            </ul>
          </section>

          <section className="text-center py-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
            <p className="text-slate-700 dark:text-slate-300 mb-4">Ready to test your tree planting decisions?</p>
            <Link href="/">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" data-testid="button-play-game">
                <Play className="h-4 w-4 mr-2" />
                Try the Simulator
              </Button>
            </Link>
          </section>

          <footer className="mt-10 pt-6 border-t border-emerald-200 dark:border-emerald-800 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              TreeSim is for educational purposes. For real planting projects, consult local 
              arborists, extension services, and native plant societies.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
