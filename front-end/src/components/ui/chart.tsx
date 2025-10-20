"use client";

import * as React from "react";
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  AreaProps,
  BarProps,
  CartesianGridProps,
  LineProps,
  TooltipProps,
  XAxisProps,
  YAxisProps,
} from "recharts";
import { cn } from "./utils";

type DataPoint = Record<string, string | number>;

interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: DataPoint[];
}

interface TooltipItemData {
  value: number | string;
  name: string;
  color?: string;
  dataKey?: string;
  payload?: {
    fill?: string;
  };
}

interface CustomTooltipProps {
  className?: string;
  active?: boolean;
  payload?: TooltipItemData[];
  label?: string;
  formatter?: (value: number | string, name: string, payload: TooltipItemData) => React.ReactNode;
  labelFormatter?: (label: string) => React.ReactNode;
}

const CustomTooltip = React.memo(({
  className,
  active,
  payload = [],
  label,
  formatter,
  labelFormatter,
}: CustomTooltipProps) => {
  if (!active || !payload.length) {
    return null;
  }

  const formattedLabel = labelFormatter ? labelFormatter(label || "") : label;

  return (
    <div className={cn("rounded-lg border bg-background px-3 py-2 text-sm shadow-sm", className)}>
      {formattedLabel && (
        <div className="mb-2 text-muted-foreground">{formattedLabel}</div>
      )}
      <div className="grid gap-2">
        {payload.map((item, index) => {
          const value = item.value;
          const name = item.name || "";
          const color = item.color || item.payload?.fill;

          return (
            <div key={index} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-muted-foreground">{name}</span>
              </div>
              <div className="font-medium">
                {formatter ? formatter(value, name, item) : value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
CustomTooltip.displayName = "CustomTooltip";

export const Chart = React.forwardRef<HTMLDivElement, ChartProps>(
  ({ className, data, children, ...props }, ref) => (
    <div ref={ref} className={cn("w-full h-[400px]", className)} {...props}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>{children}</ComposedChart>
      </ResponsiveContainer>
    </div>
  )
);
Chart.displayName = "Chart";

export const ChartArea = React.memo((props: AreaProps) => <Area {...props} />);
ChartArea.displayName = "ChartArea";

export const ChartBar = React.memo((props: BarProps) => <Bar {...props} />);
ChartBar.displayName = "ChartBar";

export const ChartLine = React.memo((props: LineProps) => <Line {...props} />);
ChartLine.displayName = "ChartLine";

export const ChartXAxis = React.memo((props: XAxisProps) => <XAxis {...props} />);
ChartXAxis.displayName = "ChartXAxis";

export const ChartYAxis = React.memo((props: YAxisProps) => <YAxis {...props} />);
ChartYAxis.displayName = "ChartYAxis";

export const ChartGrid = React.memo((props: CartesianGridProps) => <CartesianGrid {...props} />);
ChartGrid.displayName = "ChartGrid";

export const ChartTooltip = React.memo<Omit<TooltipProps<number | string, string>, "content">>(
  (props) => <Tooltip content={<CustomTooltip />} {...props} />
);
ChartTooltip.displayName = "ChartTooltip";