import { useEffect, useState } from "react";
import type { OutcomeStatus } from "@shared/schema";

interface AnimatedTreeProps {
  status: OutcomeStatus;
  heightMeters: number;
  canopyMeters: number;
  maxHeight: number;
  treeName: string;
  speciesName: string;
  animate?: boolean;
}

export function AnimatedTree({ 
  status, 
  heightMeters, 
  canopyMeters, 
  maxHeight,
  treeName,
  speciesName,
  animate = true 
}: AnimatedTreeProps) {
  const [scale, setScale] = useState(animate ? 0.1 : 1);
  const [showSparkles, setShowSparkles] = useState(false);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setScale(1);
        if (status === "thriving" || status === "surviving") {
          setShowSparkles(true);
          setTimeout(() => setShowSparkles(false), 2000);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [animate, status]);

  const heightRatio = Math.min(heightMeters / maxHeight, 1);
  const canopyRatio = Math.min(canopyMeters / (maxHeight * 0.6), 1);
  
  const getTreeColors = () => {
    switch (status) {
      case "thriving":
        return {
          leaves: "#22c55e",
          leavesSecondary: "#16a34a",
          trunk: "#8b4513",
          glow: "rgba(34, 197, 94, 0.3)",
        };
      case "surviving":
        return {
          leaves: "#84cc16",
          leavesSecondary: "#65a30d",
          trunk: "#a0522d",
          glow: "rgba(132, 204, 22, 0.2)",
        };
      case "struggling":
        return {
          leaves: "#eab308",
          leavesSecondary: "#ca8a04",
          trunk: "#8b7355",
          glow: "rgba(234, 179, 8, 0.2)",
        };
      case "dead":
        return {
          leaves: "#78716c",
          leavesSecondary: "#57534e",
          trunk: "#44403c",
          glow: "transparent",
        };
    }
  };

  const colors = getTreeColors();
  const treeHeight = 120 + (heightRatio * 80);
  const canopyWidth = 60 + (canopyRatio * 80);

  return (
    <div className="relative flex flex-col items-center" data-testid="animated-tree">
      <div 
        className="relative transition-all duration-1000 ease-out"
        style={{ 
          transform: `scale(${scale})`,
          filter: showSparkles ? `drop-shadow(0 0 20px ${colors.glow})` : undefined,
        }}
      >
        <svg 
          viewBox="0 0 200 250" 
          className="w-48 h-64 md:w-64 md:h-80"
          style={{ overflow: "visible" }}
        >
          <defs>
            <radialGradient id={`leafGradient-${status}`} cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor={colors.leavesSecondary} />
              <stop offset="100%" stopColor={colors.leaves} />
            </radialGradient>
            <filter id="treeGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect 
            x={95} 
            y={250 - treeHeight} 
            width={10} 
            height={treeHeight - 50}
            fill={colors.trunk}
            rx={2}
          />

          {status !== "dead" && (
            <>
              <ellipse
                cx={100}
                cy={250 - treeHeight + 20}
                rx={canopyWidth / 2}
                ry={canopyWidth / 2.5}
                fill={`url(#leafGradient-${status})`}
                filter={status === "thriving" ? "url(#treeGlow)" : undefined}
              />
              <ellipse
                cx={85}
                cy={250 - treeHeight + 40}
                rx={canopyWidth / 3}
                ry={canopyWidth / 3.5}
                fill={colors.leaves}
                opacity={0.8}
              />
              <ellipse
                cx={115}
                cy={250 - treeHeight + 35}
                rx={canopyWidth / 3.2}
                ry={canopyWidth / 3.8}
                fill={colors.leavesSecondary}
                opacity={0.7}
              />
            </>
          )}

          {status === "dead" && (
            <>
              <line x1={90} y1={250 - treeHeight + 30} x2={70} y2={250 - treeHeight + 10} 
                stroke={colors.trunk} strokeWidth={3} strokeLinecap="round" />
              <line x1={110} y1={250 - treeHeight + 25} x2={130} y2={250 - treeHeight + 5} 
                stroke={colors.trunk} strokeWidth={3} strokeLinecap="round" />
              <line x1={95} y1={250 - treeHeight + 40} x2={75} y2={250 - treeHeight + 30} 
                stroke={colors.trunk} strokeWidth={2} strokeLinecap="round" />
            </>
          )}

          <ellipse
            cx={100}
            cy={248}
            rx={25}
            ry={5}
            fill="currentColor"
            className="text-muted-foreground/20"
          />
        </svg>

        {showSparkles && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-ping"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${10 + Math.random() * 40}%`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: "1s",
                }}
              >
                <svg className="w-3 h-3 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 text-center">
        <h3 className="text-xl font-bold text-foreground" data-testid="text-tree-name">
          {treeName}
        </h3>
        <p className="text-sm text-muted-foreground">{speciesName}</p>
      </div>
    </div>
  );
}
