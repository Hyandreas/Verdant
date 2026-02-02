import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import type { TimelineEvent } from "@shared/schema";

interface VisualStoryProps {
  events: TimelineEvent[];
  treeName: string;
  timeHorizonMonths: number;
}

type SceneType = "planting" | "spring" | "summer" | "autumn" | "winter" | "drought" | "storm" | "thriving" | "struggling" | "milestone";

interface Scene {
  type: SceneType;
  event: TimelineEvent;
  title: string;
  description: string;
}

function getSceneType(event: TimelineEvent): SceneType {
  const eventLower = (event.event || event.type || "").toLowerCase();
  if (eventLower.includes("plant")) return "planting";
  if (eventLower.includes("drought") || eventLower.includes("heat")) return "drought";
  if (eventLower.includes("frost") || eventLower.includes("freeze") || eventLower.includes("cold") || eventLower.includes("ice")) return "winter";
  if (eventLower.includes("storm") || eventLower.includes("wind") || eventLower.includes("flood")) return "storm";
  if (eventLower.includes("pest") || eventLower.includes("disease")) return "struggling";
  if (event.survived && (event.damagePercent ?? 0) < 10) return "thriving";
  if ((event.damagePercent ?? 0) > 30) return "struggling";
  
  const monthNum = event.month % 12;
  if (monthNum >= 2 && monthNum <= 4) return "spring";
  if (monthNum >= 5 && monthNum <= 7) return "summer";
  if (monthNum >= 8 && monthNum <= 10) return "autumn";
  return "winter";
}

function getSceneColors(type: SceneType): { sky: string; ground: string; accent: string } {
  switch (type) {
    case "planting":
    case "spring":
      return { sky: "#87CEEB", ground: "#90EE90", accent: "#FFB6C1" };
    case "summer":
    case "thriving":
      return { sky: "#4FC3F7", ground: "#66BB6A", accent: "#FFD54F" };
    case "autumn":
      return { sky: "#FFCC80", ground: "#A1887F", accent: "#FF7043" };
    case "winter":
      return { sky: "#B0BEC5", ground: "#ECEFF1", accent: "#81D4FA" };
    case "drought":
      return { sky: "#FFF176", ground: "#D7CCC8", accent: "#FF8A65" };
    case "storm":
      return { sky: "#546E7A", ground: "#455A64", accent: "#78909C" };
    case "struggling":
      return { sky: "#BCAAA4", ground: "#A1887F", accent: "#8D6E63" };
    case "milestone":
      return { sky: "#CE93D8", ground: "#81C784", accent: "#FFD700" };
  }
}

function TreeSVG({ growthPercent, health, animate }: { growthPercent: number; health: "good" | "stressed" | "poor"; animate: boolean }) {
  const trunkHeight = 30 + (growthPercent * 70);
  const canopySize = 20 + (growthPercent * 60);
  
  const leafColor = health === "good" ? "#2E7D32" : health === "stressed" ? "#9E9D24" : "#795548";
  const trunkColor = health === "poor" ? "#5D4037" : "#8D6E63";
  
  return (
    <g className={animate ? "animate-pulse" : ""} style={{ transition: "all 1s ease-out" }}>
      <rect
        x={145}
        y={200 - trunkHeight}
        width={10}
        height={trunkHeight}
        fill={trunkColor}
        rx={2}
      />
      
      <ellipse
        cx={150}
        cy={200 - trunkHeight - canopySize / 2}
        rx={canopySize}
        ry={canopySize * 0.8}
        fill={leafColor}
        opacity={0.9}
      />
      <ellipse
        cx={135}
        cy={200 - trunkHeight - canopySize / 3}
        rx={canopySize * 0.6}
        ry={canopySize * 0.5}
        fill={leafColor}
        opacity={0.8}
      />
      <ellipse
        cx={165}
        cy={200 - trunkHeight - canopySize / 3}
        rx={canopySize * 0.6}
        ry={canopySize * 0.5}
        fill={leafColor}
        opacity={0.8}
      />
    </g>
  );
}

function seededRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function WeatherOverlay({ type, seed }: { type: SceneType; seed: number }) {
  const positions = useMemo(() => {
    const random = seededRandom(seed);
    return {
      snow: Array.from({ length: 30 }, () => ({
        cx: random() * 300,
        cy: random() * 200,
        duration: 2 + random() * 2,
        delay: random() * 2,
      })),
      rain: Array.from({ length: 20 }, () => ({
        x1: 50 + random() * 200,
        x2: 30 + random() * 200,
        duration: 0.3 + random() * 0.3,
        delay: random() * 0.5,
      })),
      spring: Array.from({ length: 12 }, (_, i) => ({
        x: 30 + (i % 4) * 80,
        y: 20 + Math.floor(i / 4) * 30,
        duration: 3 + random() * 2,
        delay: random() * 2,
      })),
      autumn: Array.from({ length: 15 }, () => ({
        x: random() * 300,
        y: random() * 150,
        duration: 4 + random() * 3,
        delay: random() * 3,
        colorIdx: Math.floor(random() * 3),
      })),
      sparkles: Array.from({ length: 8 }, () => ({
        cx: random() * 300,
        cy: random() * 100,
      })),
    };
  }, [seed]);

  if (type === "winter") {
    return (
      <g>
        {positions.snow.map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={2}
            fill="white"
            opacity={0.8}
            style={{
              animation: `fall ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </g>
    );
  }
  
  if (type === "storm") {
    return (
      <g>
        {positions.rain.map((p, i) => (
          <line
            key={i}
            x1={p.x1}
            y1={0}
            x2={p.x2}
            y2={50}
            stroke="#78909C"
            strokeWidth={1}
            opacity={0.6}
            style={{
              animation: `rainfall ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
        <path
          d="M80 30 L90 50 L70 50 L80 70"
          stroke="#FFD700"
          strokeWidth={2}
          fill="none"
          style={{ animation: "flash 3s ease-in-out infinite" }}
        />
      </g>
    );
  }
  
  if (type === "drought" || type === "summer") {
    return (
      <g>
        <circle cx={250} cy={30} r={20} fill="#FFD700" opacity={0.9} />
        {[...Array(8)].map((_, i) => (
          <line
            key={i}
            x1={250 + Math.cos((i * Math.PI) / 4) * 25}
            y1={30 + Math.sin((i * Math.PI) / 4) * 25}
            x2={250 + Math.cos((i * Math.PI) / 4) * 35}
            y2={30 + Math.sin((i * Math.PI) / 4) * 35}
            stroke="#FFD700"
            strokeWidth={2}
            className="animate-pulse"
          />
        ))}
        {type === "drought" && (
          <g className="animate-pulse" style={{ animationDuration: "2s" }}>
            {[...Array(5)].map((_, i) => (
              <path
                key={i}
                d={`M${100 + i * 40} 195 Q${105 + i * 40} 190 ${110 + i * 40} 195`}
                stroke="#D7CCC8"
                strokeWidth={2}
                fill="none"
                opacity={0.6}
              />
            ))}
          </g>
        )}
      </g>
    );
  }
  
  if (type === "spring" || type === "planting") {
    return (
      <g>
        {positions.spring.map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y})`}>
            <path
              d="M0 8 Q4 0 8 8 Q4 4 0 8"
              fill="#F8BBD9"
              opacity={0.6}
              style={{
                animation: `float ${p.duration}s ease-in-out infinite`,
                animationDelay: `${p.delay}s`,
              }}
            />
          </g>
        ))}
      </g>
    );
  }
  
  if (type === "autumn") {
    const colors = ["#FF7043", "#FFA726", "#FFCC80"];
    return (
      <g>
        {positions.autumn.map((p, i) => (
          <path
            key={i}
            d="M0 0 Q3 2 0 5 Q-3 2 0 0"
            fill={colors[p.colorIdx]}
            transform={`translate(${p.x}, ${p.y})`}
            opacity={0.7}
            style={{
              animation: `leafFall ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </g>
    );
  }
  
  if (type === "thriving" || type === "milestone") {
    return (
      <g>
        {positions.sparkles.map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={3}
            fill="#FFD700"
            className="animate-ping"
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: "1.5s",
            }}
          />
        ))}
      </g>
    );
  }
  
  return null;
}

function SceneIllustration({ scene, sceneIndex, totalScenes }: { scene: Scene; sceneIndex: number; totalScenes: number }) {
  const colors = getSceneColors(scene.type);
  const growthPercent = Math.min(1, (sceneIndex + 1) / totalScenes);
  const damage = scene.event.damagePercent ?? 0;
  const health = damage > 30 ? "poor" : damage > 10 ? "stressed" : "good";
  
  return (
    <svg viewBox="0 0 300 200" className="w-full h-full" style={{ transition: "all 0.5s ease-out" }}>
      <defs>
        <linearGradient id={`sky-${scene.type}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.sky} />
          <stop offset="100%" stopColor={colors.sky} stopOpacity={0.7} />
        </linearGradient>
        <linearGradient id={`ground-${scene.type}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.ground} />
          <stop offset="100%" stopColor={colors.ground} stopOpacity={0.8} />
        </linearGradient>
      </defs>
      
      <rect x={0} y={0} width={300} height={200} fill={`url(#sky-${scene.type})`} />
      
      <ellipse cx={150} cy={220} rx={180} ry={40} fill={`url(#ground-${scene.type})`} />
      
      <WeatherOverlay type={scene.type} seed={sceneIndex + 1} />
      
      <TreeSVG growthPercent={growthPercent} health={health} animate={scene.type === "thriving"} />
      
      {scene.type === "planting" && (
        <g>
          <rect x={120} y={190} width={60} height={10} fill="#8D6E63" rx={2} />
          <text x={150} y={198} textAnchor="middle" fontSize={6} fill="white">PLANTED</text>
        </g>
      )}
    </svg>
  );
}

export function VisualStory({ events, treeName, timeHorizonMonths }: VisualStoryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const scenes: Scene[] = events.map((event) => ({
    type: getSceneType(event),
    event,
    title: event.event || event.type || "Event",
    description: generateDescription(event, treeName),
  }));
  
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  
  useEffect(() => {
    clearTimer();
    if (isPlaying && scenes.length > 1) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % scenes.length);
      }, 4000);
    }
    return clearTimer;
  }, [isPlaying, scenes.length, clearTimer]);
  
  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      clearTimer();
    }
    setIsPlaying(prev => !prev);
  }, [isPlaying, clearTimer]);
  
  if (scenes.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No events to display in the story.</p>
      </Card>
    );
  }
  
  const currentScene = scenes[currentIndex];
  
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[3/2] bg-gradient-to-b from-sky-100 to-green-50 dark:from-slate-800 dark:to-slate-900">
        <div className="absolute inset-0 transition-all duration-500">
          <SceneIllustration 
            scene={currentScene} 
            sceneIndex={currentIndex}
            totalScenes={scenes.length}
          />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              {formatMonthYear(currentScene.event.month)}
            </Badge>
            {currentScene.event.survived ? (
              <Badge className="bg-emerald-500/80 text-white border-0">Survived</Badge>
            ) : (
              <Badge className="bg-red-500/80 text-white border-0">Did not survive</Badge>
            )}
          </div>
          <h3 className="text-xl font-bold text-white mb-1" data-testid="text-scene-title">
            {currentScene.title}
          </h3>
          <p className="text-white/80 text-sm" data-testid="text-scene-description">
            {currentScene.description}
          </p>
        </div>
        
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <Badge variant="outline" className="bg-black/30 text-white border-white/30">
            {currentIndex + 1} / {scenes.length}
          </Badge>
        </div>
      </div>
      
      <div className="p-4 flex items-center justify-between bg-card">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentIndex((prev) => (prev - 1 + scenes.length) % scenes.length)}
            disabled={scenes.length <= 1}
            data-testid="button-prev-scene"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handlePlayPause}
            data-testid="button-play-pause"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % scenes.length)}
            disabled={scenes.length <= 1}
            data-testid="button-next-scene"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex gap-1">
          {scenes.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex 
                  ? "bg-primary w-4" 
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              data-testid={`button-scene-dot-${idx}`}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

function formatMonthYear(monthIndex: number): string {
  const year = Math.floor(monthIndex / 12) + 1;
  const month = monthIndex % 12;
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${monthNames[month]}, Year ${year}`;
}

function generateDescription(event: TimelineEvent, treeName: string): string {
  const eventLower = (event.event || event.type || "").toLowerCase();
  
  if (eventLower.includes("plant")) {
    return `${treeName} begins their journey in a new home. The soil is prepared and the roots are settling in.`;
  }
  if (eventLower.includes("drought")) {
    return event.survived
      ? `${treeName} endures the dry spell, drawing deep from their roots to survive the drought.`
      : `The prolonged drought proved too much for ${treeName}'s young roots to handle.`;
  }
  if (eventLower.includes("frost") || eventLower.includes("freeze")) {
    return event.survived
      ? `Winter's icy grip tests ${treeName}, but they hold strong against the cold.`
      : `The severe frost damaged ${treeName} beyond recovery.`;
  }
  if (eventLower.includes("storm") || eventLower.includes("wind")) {
    return event.survived
      ? `${treeName} bends but doesn't break as powerful winds sweep through.`
      : `The storm's fury was too great for ${treeName} to withstand.`;
  }
  if (eventLower.includes("pest") || eventLower.includes("disease")) {
    return event.survived
      ? `${treeName} fights off an attack, showing remarkable resilience.`
      : `An infestation overwhelmed ${treeName}'s natural defenses.`;
  }
  if (eventLower.includes("growth") || eventLower.includes("thrive")) {
    return `${treeName} flourishes with new growth, reaching ever higher toward the sky.`;
  }
  
  return event.survived
    ? `${treeName} continues to grow stronger with each passing season.`
    : `${treeName}'s journey comes to an end.`;
}
