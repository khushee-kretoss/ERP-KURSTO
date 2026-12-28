'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface Expense {
  date: string
  type: string
  platform?: string
  amountUSD: number
  note?: string
}

interface AddExpenseModalProps {
  onClose: () => void
  onAdd: (expense: Expense) => void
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

export default function AddExpenseModal({ onClose, onAdd }: AddExpenseModalProps) {
  const [formData, setFormData] = useState<Expense>({
    date: new Date().toISOString().split('T')[0],
    type: 'Other',
    platform: '',
    amountUSD: 0,
    note: '',
  })

  const handleChange = (field: keyof Expense, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.type && formData.amountUSD > 0) {
      onAdd(formData)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50">
      <div className="bg-white w-full md:max-w-md rounded-t-2xl md:rounded-lg max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 md:px-6 md:py-4 flex justify-between items-start gap-3">
          <h2 className="text-lg md:text-xl font-bold text-kursto-text">Add Expense</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">Date *</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
              required
            />
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">Type *</label>
            <select
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
              required
            >
              {expenseTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Platform */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">Platform (Optional)</label>
            <input
              type="text"
              value={formData.platform || ''}
              onChange={(e) => handleChange('platform', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
              placeholder="e.g., Facebook, Google, Shopify"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">Amount (USD) *</label>
            <input
              type="number"
              value={formData.amountUSD}
              onChange={(e) => handleChange('amountUSD', parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
              placeholder="0.00"
              step="0.01"
              required
            />
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">Note (Optional)</label>
            <textarea
              value={formData.note || ''}
              onChange={(e) => handleChange('note', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
              placeholder="What was this expense for?"
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse md:flex-row gap-2 md:gap-3 pt-3 border-t border-gray-200">
            <button onClick={onClose} className="btn-secondary text-sm py-2">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-sm py-2">
              Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
