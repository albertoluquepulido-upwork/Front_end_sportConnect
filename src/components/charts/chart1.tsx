'use client';

import { TrendingUp } from 'lucide-react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartConfig = {
  sets: {
    label: 'Sets',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig;

interface ChartData {
  muscle: string;
  sets: number;
}

interface ChartRadarGridCircleProps {
  data?: ChartData[];
}

export function ChartRadarGridCircle({ data }: ChartRadarGridCircleProps) {
  const defaultChartData = [
    { muscle: 'Arms', sets: 0 },
    { muscle: 'Chest', sets: 0 },
    { muscle: 'Legs', sets: 0 },
    { muscle: 'Shoulders', sets: 0 },
    { muscle: 'Back', sets: 0 },
    { muscle: 'Core', sets: 0 },
  ];

  const chartData = data || defaultChartData;

  return (
    <Card className="w-full xl:w-1/2">
      <CardHeader className="items-center pb-4">
        <CardTitle>Number of sets - MuscleGroup</CardTitle>
        <CardDescription>
          Showing the number of sets of each muscle
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadarChart data={chartData}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <PolarGrid gridType="circle" />
            <PolarAngleAxis dataKey="muscle" />
            <Radar
              dataKey="sets"
              fill="var(--color-primary-400)"
              fillOpacity={0.7}
              dot={{
                r: 4,
                fillOpacity: 1,
              }}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          You are 1.2% stronger this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground flex items-center gap-2 leading-none">
          January - June 2025
        </div>
      </CardFooter>
    </Card>
  );
}
