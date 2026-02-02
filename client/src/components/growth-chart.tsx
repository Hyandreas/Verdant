import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { GrowthDataPoint } from "@shared/schema";

interface GrowthChartProps {
  data: GrowthDataPoint[];
  timeHorizonMonths: number;
}

function formatMonth(month: number): string {
  if (month < 12) return `${month}mo`;
  const years = Math.floor(month / 12);
  const months = month % 12;
  if (months === 0) return `${years}yr`;
  return `${years}yr ${months}mo`;
}

export function GrowthChart({ data, timeHorizonMonths }: GrowthChartProps) {
  const chartData = useMemo(() => {
    return data.map((point) => ({
      ...point,
      monthLabel: formatMonth(point.month),
      survivalPct: Math.round(point.survivalProbability * 100),
    }));
  }, [data]);

  const tickInterval = useMemo(() => {
    if (timeHorizonMonths <= 12) return 1;
    if (timeHorizonMonths <= 60) return 6;
    if (timeHorizonMonths <= 120) return 12;
    return 24;
  }, [timeHorizonMonths]);

  const filteredTicks = useMemo(() => {
    return chartData
      .filter((_, idx) => idx % tickInterval === 0 || idx === chartData.length - 1)
      .map(d => d.month);
  }, [chartData, tickInterval]);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Growth Projection</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="height" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="height" data-testid="tab-chart-height">Height</TabsTrigger>
            <TabsTrigger value="canopy" data-testid="tab-chart-canopy">Canopy</TabsTrigger>
            <TabsTrigger value="dbh" data-testid="tab-chart-dbh">Trunk</TabsTrigger>
            <TabsTrigger value="survival" data-testid="tab-chart-survival">Survival</TabsTrigger>
          </TabsList>

          <TabsContent value="height" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  ticks={filteredTicks}
                  tickFormatter={formatMonth}
                  className="text-xs"
                />
                <YAxis 
                  unit=" ft" 
                  className="text-xs"
                  width={50}
                />
                <Tooltip 
                  formatter={(value: number) => [`${value.toFixed(1)} ft`, "Height"]}
                  labelFormatter={(label) => formatMonth(label)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))', 
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '0.375rem'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="heightFt" 
                  stroke="hsl(var(--chart-1))" 
                  strokeWidth={2}
                  dot={false}
                  name="Height"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="canopy" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  ticks={filteredTicks}
                  tickFormatter={formatMonth}
                  className="text-xs"
                />
                <YAxis 
                  unit=" ft" 
                  className="text-xs"
                  width={50}
                />
                <Tooltip 
                  formatter={(value: number) => [`${value.toFixed(1)} ft`, "Canopy Spread"]}
                  labelFormatter={(label) => formatMonth(label)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))', 
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '0.375rem'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="canopyFt" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  dot={false}
                  name="Canopy Spread"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="dbh" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  ticks={filteredTicks}
                  tickFormatter={formatMonth}
                  className="text-xs"
                />
                <YAxis 
                  unit=" in" 
                  className="text-xs"
                  width={50}
                />
                <Tooltip 
                  formatter={(value: number) => [`${value.toFixed(1)} in`, "Trunk Diameter"]}
                  labelFormatter={(label) => formatMonth(label)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))', 
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '0.375rem'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="dbhInches" 
                  stroke="hsl(var(--chart-3))" 
                  strokeWidth={2}
                  dot={false}
                  name="Trunk Diameter (DBH)"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="survival" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  ticks={filteredTicks}
                  tickFormatter={formatMonth}
                  className="text-xs"
                />
                <YAxis 
                  unit="%" 
                  domain={[0, 100]}
                  className="text-xs"
                  width={50}
                />
                <Tooltip 
                  formatter={(value: number) => [`${value}%`, "Survival Probability"]}
                  labelFormatter={(label) => formatMonth(label)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))', 
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '0.375rem'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="survivalPct"
                  fill="hsl(var(--chart-1) / 0.2)"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Survival Probability"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
