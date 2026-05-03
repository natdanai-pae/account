"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface RevenueChartProps {
  revenueTrend: { month: string; revenue: number }[];
  expenseTrend: { month: string; expense: number }[];
}

export function RevenueChart({ revenueTrend, expenseTrend }: RevenueChartProps) {
  // Combine data for the chart
  const chartData = revenueTrend.map((rev, index) => ({
    month: rev.month,
    revenue: rev.revenue,
    expense: expenseTrend[index]?.expense || 0,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>แนวโน้มรายรับและรายจ่าย</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value: any) => `฿${(Number(value) || 0).toLocaleString()}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              strokeWidth={2}
              name="รายรับ"
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={2}
              name="รายจ่าย"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
