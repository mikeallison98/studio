'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { chartData } from '@/lib/data';

const chartConfig = {
  creditCard: {
    label: 'Credit Card',
    color: 'hsl(var(--chart-1))',
  },
  studentLoan: {
    label: 'Student Loan',
    color: 'hsl(var(--chart-2))',
  },
  carLoan: {
    label: 'Car Loan',
    color: 'hsl(var(--chart-3))',
  },
  personalLoan: {
    label: 'Personal Loan',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export default function DebtChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[400px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          tickFormatter={(value) => `$${Number(value) / 1000}k`}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              formatter={(value) =>
                `$${Number(value).toLocaleString('en-US')}`
              }
              indicator="dot"
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar
          dataKey="creditCard"
          stackId="a"
          fill="var(--color-creditCard)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="studentLoan"
          stackId="a"
          fill="var(--color-studentLoan)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="carLoan"
          stackId="a"
          fill="var(--color-carLoan)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="personalLoan"
          stackId="a"
          fill="var(--color-personalLoan)"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  );
}
