'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import AddExpenseModal from '@/components/AddExpenseModal'

interface Expense {
  id: string
  date: string
  type: string
  platform?: string
  amountUSD: number
  note?: string
  isSample?: boolean
}

const expenseTypes = [
  'Meta Ads',
  'Google Ads',
  'Other ads',
  'Software',
  'Packaging',
  'Samples',
  'Shipping supplies',
  'Other',
]

const mockExpenses: Expense[] = [
  {
    id: '1',
    date: '2024-04-25',
    type: 'Meta Ads',
    platform: 'Facebook',
    amountUSD: 450,
    note: 'Instagram & Facebook ads',
    isSample: true,
  },
  {
    id: '2',
    date: '2024-04-24',
    type: 'Google Ads',
    platform: 'Google',
    amountUSD: 320,
    note: 'Google Shopping ads',
    isSample: true,
  },
  {
    id: '3',
    date: '2024-04-23',
    type: 'Packaging',
    amountUSD: 380,
    note: 'Boxes and bubble wrap',
    isSample: true,
  },
  {
    id: '4',
    date: '2024-04-22',
    type: 'Software',
    amountUSD: 99,
    note: 'Monthly Shopify plan',
    isSample: true,
  },
  {
    id: '5',
    date: '2024-04-20',
    type: 'Shipping supplies',
    amountUSD: 150,
    note: 'Packing tape and labels',
    isSample: true,
  },
  {
    id: '6',
    date: '2024-04-18',
    type: 'Meta Ads',
    platform: 'Facebook',
    amountUSD: 280,
    note: 'TikTok ads',
    isSample: true,
  },
]

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses)
  const [showModal, setShowModal] = useState(false)

  // Calculate statistics
  const currentMonth = expenses.filter(e => {
    const date = new Date(e.date)
    return date.getMonth() === new Date().getMonth()
  })

  const totalExpenses = currentMonth.reduce((sum, e) => sum + e.amountUSD, 0)
  const adsExpenses = currentMonth
    .filter(e => e.type.includes('Ads'))
    .reduce((sum, e) => sum + e.amountUSD, 0)
  const otherExpenses = totalExpenses - adsExpenses

  // Chart data - expenses by type
  const chartData = expenseTypes.map(type => ({
    type,
    amount: currentMonth
      .filter(e => e.type === type)
      .reduce((sum, e) => sum + e.amountUSD, 0),
  })).filter(d => d.amount > 0)

  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Date.now().toString(),
    }
    setExpenses([...expenses, expense])
    setShowModal(false)
  }

  return (
    <div className="min-h-screen bg-kursto-light">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 py-4 md:px-8 md:py-6 flex justify-between items-start gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-kursto-text mb-1">Expenses</h1>
            <p className="text-xs md:text-sm text-gray-500">Track business expenses and ad spend</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2 text-sm py-2 flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Expense
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 py-4 md:px-8 md:py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-2">This Month Total</div>
            <div className="text-2xl md:text-3xl font-bold text-loss">${totalExpenses.toFixed(0)}</div>
            <div className="text-xs text-gray-500 mt-2">{currentMonth.length} transactions</div>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-2">Ads Spend</div>
            <div className="text-2xl md:text-3xl font-bold text-loss">${adsExpenses.toFixed(0)}</div>
            <div className="text-xs text-gray-500 mt-2">{((adsExpenses / totalExpenses) * 100).toFixed(0)}% of total</div>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-2">Other Expenses</div>
            <div className="text-2xl md:text-3xl font-bold text-loss">${otherExpenses.toFixed(0)}</div>
            <div className="text-xs text-gray-500 mt-2">{((otherExpenses / totalExpenses) * 100).toFixed(0)}% of total</div>
          </div>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="px-4 py-4 md:px-8 md:py-6">
          <div className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
            <h2 className="text-lg md:text-xl font-bold text-kursto-text mb-4">Expenses by Type</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="type" stroke="#999" tick={{ fontSize: 12 }} />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Bar dataKey="amount" fill="#ef4444" name="Amount" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Expenses Table */}
      <div className="px-4 py-4 md:px-8 md:py-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Platform</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Note</th>
                </tr>
              </thead>
              <tbody>
                {expenses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500 text-sm">
                      No expenses yet
                    </td>
                  </tr>
                ) : (
                  expenses.map((expense) => (
                    <tr key={expense.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700">{new Date(expense.date).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">
                          {expense.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{expense.platform || '—'}</td>
                      <td className="px-4 py-3 text-right font-bold text-loss">${expense.amountUSD.toFixed(2)}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{expense.note}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Expense Modal */}
      {showModal && (
        <AddExpenseModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddExpense}
        />
      )}
    </div>
  )
}
