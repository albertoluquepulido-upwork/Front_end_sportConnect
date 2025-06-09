'use client';

import * as React from 'react';
import { TrendingUp } from 'lucide-react';
import { Label, Pie, PieChart, Cell } from 'recharts';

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

export const description = 'A donut chart with text';

const chartConfig = {
  arms: {
    label: 'arms',
    color: 'var(--chart-1)', // O usa un color directo como 'red'
  },
  chest: {
    label: 'chest',
    color: 'var(--chart-2)', // Cambiado de '--color-orange-300'
  },
  legs: {
    label: 'legs',
    color: 'var(--chart-3)',
  },
  shoulders: {
    label: 'shoulders',
    color: 'var(--chart-4)',
  },
  back: {
    label: 'back',
    color: 'var(--chart-5)', // O mantén 'lightblue'
  },
  core: {
    label: 'core',
    color: 'var(--chart-6)', // O mantén 'orange'
  },
} satisfies ChartConfig;

export function ChartPieDonutText({ data }: any) {
  const chartData = data;

  const totalVisitors = React.useMemo(() => {
    return chartData.reduce((acc: any, curr: any) => acc + curr.weight, 0);
  }, [chartData]);

  return (
    <Card className="flex w-full flex-col xl:w-1/2">
      <CardHeader className="items-center pb-0">
        <CardTitle>Total weight lifted</CardTitle>
        <CardDescription>
          Showing the total weight lifted of each muscle group
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="weight"
              nameKey="muscle"
              innerRadius={60}
              strokeWidth={5}
            >
              {chartData.map((entry: any, index: number) => (
                <Cell
                  key={`cell-${index}`}
                  //@ts-ignore
                  fill={chartConfig[entry.muscle]?.color || '#8884d8'}
                />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalVisitors.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Total weight
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          You are 1.2% stronger this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          January - June 2025
        </div>
      </CardFooter>
    </Card>
  );
}
