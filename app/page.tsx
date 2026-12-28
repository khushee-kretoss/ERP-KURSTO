'use client'

import { useState, Suspense, lazy, memo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StatCard from '@/components/StatCard'
import dynamic from 'next/dynamic'

const SalesChart = dynamic(() => import('@/components/SalesChart'), { loading: () => <div className="h-80 bg-slate-100 rounded-lg animate-pulse" /> })
const TopProducts = dynamic(() => import('@/components/TopProducts'), { loading: () => <div className="h-80 bg-slate-100 rounded-lg animate-pulse" /> })
const OrdersToShip = dynamic(() => import('@/components/OrdersToShip'), { loading: () => <div className="h-96 bg-slate-100 rounded-lg animate-pulse" /> })
const LowStock = dynamic(() => import('@/components/LowStock'), { loading: () => <div className="h-80 bg-slate-100 rounded-lg animate-pulse" /> })

const mockData = {
  currentMonth: {
    sales: 12850,
    ordersCount: 24,
    expenses: 2340,
    profit: 10510,
  },
  chartData: [
    { month: 'Jan', sales: 8500, profit: 6200 },
    { month: 'Feb', sales: 9200, profit: 6800 },
    { month: 'Mar', sales: 10500, profit: 7800 },
    { month: 'Apr', sales: 12850, profit: 10510 },
  ],
  topProducts: [
    { id: 1, name: 'Brass Knob - Polished', profit: 456, margin: 32 },
    { id: 2, name: 'Door Pull - Brushed', profit: 382, margin: 28 },
    { id: 3, name: 'Wall Hook - Gold', profit: 298, margin: 35 },
    { id: 4, name: 'Cabinet Handle - Matte', profit: 215, margin: 25 },
    { id: 5, name: 'Door Knocker - Classic', profit: 182, margin: 22 },
  ],
  ordersToShip: [
    { id: 1, orderNum: 'ORD-2024-1240', customer: 'John Smith', items: 3, amount: 245 },
    { id: 2, orderNum: 'ORD-2024-1241', customer: 'Sarah Johnson', items: 2, amount: 198 },
    { id: 3, orderNum: 'ORD-2024-1242', customer: 'Mike Chen', items: 5, amount: 420 },
  ],
  lowStock: [
    { id: 1, name: 'Brass Knob - Polished', stock: 8, threshold: 20 },
    { id: 2, name: 'Wall Hook - Gold', stock: 12, threshold: 25 },
    { id: 3, name: 'Door Pull - Brushed', stock: 5, threshold: 15 },
  ],
}

export default function Dashboard() {
  const [month, setMonth] = useState(3) // April (0-indexed)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  const goToPrevMonth = () => setMonth(m => (m - 1 + 12) % 12)
  const goToNextMonth = () => setMonth(m => (m + 1) % 12)

  return (
    <div className="p-8">
      {/* Month Picker */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-kursto-text">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">April 2024</p>
        </div>
        <div className="flex items-center gap-4 bg-white rounded-lg p-3 border border-gray-200">
          <button onClick={goToPrevMonth} className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft className="w-5 h-5 text-kursto-brown" />
          </button>
          <select
            value={month}
            onChange={(e) => setMonth(parseInt(e.target.value))}
            className="text-sm font-semibold text-kursto-text border-none bg-transparent cursor-pointer"
          >
            {months.map((m, idx) => (
              <option key={idx} value={idx}>{m}</option>
            ))}
          </select>
          <button onClick={goToNextMonth} className="p-1 hover:bg-gray-100 rounded">
            <ChevronRight className="w-5 h-5 text-kursto-brown" />
          </button>
        </div>
      </div>

      {/* Top 4 Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Sales"
          value={`$${mockData.currentMonth.sales.toLocaleString()}`}
          subtext="₹1,075,775 INR"
        />
        <StatCard
          label="Orders"
          value={mockData.currentMonth.ordersCount}
          subtext="+12 this month"
        />
        <StatCard
          label="Expenses"
          value={`$${mockData.currentMonth.expenses.toLocaleString()}`}
          subtext="₹206,890 INR"
          color="red"
        />
        <StatCard
          label="Profit"
          value={`$${mockData.currentMonth.profit.toLocaleString()}`}
          subtext="₹868,885 INR"
          color="green"
        />
      </div>

      {/* Chart and Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sales vs Profit Chart */}
        <div className="lg:col-span-2">
          <SalesChart data={mockData.chartData} />
        </div>

        {/* Top Products */}
        <div>
          <TopProducts products={mockData.topProducts} />
        </div>
      </div>

      {/* Orders and Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OrdersToShip orders={mockData.ordersToShip} />
        <LowStock products={mockData.lowStock} />
      </div>
    </div>
  )
}
