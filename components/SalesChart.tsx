'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface ChartData {
  month: string
  sales: number
  profit: number
}

interface SalesChartProps {
  data: ChartData[]
}

export default function SalesChart({ data }: SalesChartProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-kursto-text mb-4">Sales vs Profit by Month</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#8a4b25"
            strokeWidth={2}
            dot={{ fill: '#8a4b25', r: 4 }}
            name="Sales"
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: '#10b981', r: 4 }}
            name="Profit"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
