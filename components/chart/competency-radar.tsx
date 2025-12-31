"use client";

import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface CompetencyData {
  subject: string;
  score: number;
}

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function CompetencyRadar() {
  const [data, setData] = useState<CompetencyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/analytics/competency");
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (error) {
        console.error("Failed to fetch competency data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <Card className="flex flex-col h-full bg-crystal dark:bg-charcoal border-pearl dark:border-shadow shadow-md">
        <CardHeader className="items-center pb-4">
          <CardTitle>Rapor Kompetensi</CardTitle>
          <CardDescription>Memuat data...</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0 min-h-[250px] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-blue border-t-transparent rounded-full animate-spin" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col h-full bg-crystal dark:bg-charcoal border-pearl dark:border-shadow shadow-lg">
      <CardHeader className="items-center pb-4 border-b border-pearl">
        <CardTitle className="text-xl text-ink dark:text-crystal">
          Rapor Kompetensi
        </CardTitle>
        <CardDescription className="text-ash">
          Analisis performa berdasarkan penilaian tugas
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0 mt-6">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <RadarChart data={data}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <PolarGrid className="stroke-gray-200 dark:stroke-gray-700" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <Radar
              dataKey="score"
              name="Score"
              stroke="var(--color-score)" // Uses chart-1 from CSS variable
              fill="var(--color-score)"
              fillOpacity={0.5}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm text-ash pt-4 border-t border-pearl">
        <div className="flex items-center gap-2 font-medium leading-none text-ink dark:text-crystal">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Menampilkan rata-rata nilai dari seluruh tugas yang disetujui.
        </div>
      </CardFooter>
    </Card>
  );
}
