import { Link } from "wouter";
import { SimulationForm } from "@/components/simulation-form";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { TreePine, BookOpen, Leaf, Droplets, Thermometer, MapPin } from "lucide-react";

export default function Home() {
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
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 tracking-wide">Learn How Trees Grow</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/about">
              <Button variant="ghost" size="sm" className="text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900" data-testid="link-about">
                <BookOpen className="h-4 w-4 mr-1.5" />
                Learn More
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/50 rounded-full text-emerald-700 dark:text-emerald-300 text-sm mb-4">
              <Leaf className="h-4 w-4" />
              <span>Interactive Tree Care Education</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-slate-800 dark:text-slate-100">
              Will Your Tree Thrive?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
              Discover how location, climate, species selection, and care practices 
              determine whether a tree survives or struggles. Make choices and see the outcomes.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 text-center border border-emerald-100 dark:border-emerald-900">
              <MapPin className="h-5 w-5 mx-auto mb-1.5 text-blue-500" />
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Location Matters</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Climate zones affect survival</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 text-center border border-emerald-100 dark:border-emerald-900">
              <Thermometer className="h-5 w-5 mx-auto mb-1.5 text-orange-500" />
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Right Species</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Match trees to conditions</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 text-center border border-emerald-100 dark:border-emerald-900">
              <Droplets className="h-5 w-5 mx-auto mb-1.5 text-cyan-500" />
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Proper Care</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Watering and maintenance</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-emerald-900 shadow-sm">
            <div className="p-4 border-b border-emerald-100 dark:border-emerald-900">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <TreePine className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Create Your Scenario
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Choose conditions and see how different factors affect tree growth over time
              </p>
            </div>
            <div className="p-4">
              <SimulationForm />
            </div>
          </div>

          <div className="mt-8 bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
            <div className="flex gap-3">
              <div className="shrink-0">
                <BookOpen className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h4 className="font-medium text-amber-800 dark:text-amber-200 text-sm">Did you know?</h4>
                <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                  Urban trees face unique challenges: heat islands, compacted soil, and road salt can 
                  reduce their lifespan by 50% compared to forest trees. Proper species selection 
                  for your location is crucial for long-term survival.
                </p>
                <Link href="/about">
                  <Button variant="ghost" size="sm" className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-transparent p-0 h-auto mt-2" data-testid="button-learn-science">
                    Learn the science behind tree growth
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <footer className="mt-10 pt-6 border-t border-emerald-200 dark:border-emerald-800 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              TreeSim uses real climate data and research-based growth models for educational purposes.
              For actual planting decisions, consult local arborists and extension services.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
