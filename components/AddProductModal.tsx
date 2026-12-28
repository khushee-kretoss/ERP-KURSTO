'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface Product {
  name: string
  finish: string
  size: string
  buyPriceINR: number
  extraCostUSD: number
  b2bPriceUSD: number
  gstPercent: number
  sellingPriceUSD: number
  compareAtPrice: number
}

interface AddProductModalProps {
  onClose: () => void
  onAdd: (product: Product) => void
}

export default function AddProductModal({ onClose, onAdd }: AddProductModalProps) {
  const [formData, setFormData] = useState<Product>({
    name: '',
    finish: 'Polished',
    size: '',
    buyPriceINR: 0,
    extraCostUSD: 0,
    b2bPriceUSD: 0,
    gstPercent: 18,
    sellingPriceUSD: 0,
    compareAtPrice: 0,
  })

  const handleChange = (field: keyof Product, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const calculateSuggestedPrice = () => {
    const totalCost = (formData.buyPriceINR / 88.5) + 6 + 6
    const suggested = Math.min(totalCost / 0.75, 99)
    return suggested.toFixed(2)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.size && formData.b2bPriceUSD > 0 && formData.sellingPriceUSD > 0) {
      onAdd(formData)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-kursto-text">Add Product</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">
              Product Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
              placeholder="e.g., Brass Knob - Polished"
              required
            />
          </div>

          {/* Finish & Size */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                Finish
              </label>
              <select
                value={formData.finish}
                onChange={(e) => handleChange('finish', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
              >
                <option>Polished</option>
                <option>Brushed</option>
                <option>Gold</option>
                <option>Matte</option>
                <option>Antique</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                Size *
              </label>
              <input
                type="text"
                value={formData.size}
                onChange={(e) => handleChange('size', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder='e.g., 1.25"'
                required
              />
            </div>
          </div>

          {/* Buy Price & Extra Cost */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                Buy Price (INR) *
              </label>
              <input
                type="number"
                value={formData.buyPriceINR}
                onChange={(e) => handleChange('buyPriceINR', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder="₹"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                Extra Cost (USD)
              </label>
              <input
                type="number"
                value={formData.extraCostUSD}
                onChange={(e) => handleChange('extraCostUSD', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder="$"
                step="0.1"
              />
            </div>
          </div>

          {/* B2B Price & GST */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                B2B Price (USD) *
              </label>
              <input
                type="number"
                value={formData.b2bPriceUSD}
                onChange={(e) => handleChange('b2bPriceUSD', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder="$"
                step="0.1"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                GST %
              </label>
              <input
                type="number"
                value={formData.gstPercent}
                onChange={(e) => handleChange('gstPercent', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder="18"
                step="0.1"
              />
            </div>
          </div>

          {/* Selling Price & Compare Price */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                Selling Price (USD) *
              </label>
              <input
                type="number"
                value={formData.sellingPriceUSD}
                onChange={(e) => handleChange('sellingPriceUSD', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder="$"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                Compare-At Price
              </label>
              <input
                type="number"
                value={formData.compareAtPrice}
                onChange={(e) => handleChange('compareAtPrice', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
                placeholder="$"
              />
            </div>
          </div>

          {/* Suggested Price Hint */}
          <div className="bg-kursto-cream border border-kursto-gold/50 rounded p-3 text-sm text-kursto-text">
            <p className="font-semibold mb-1">Suggested Sell Price: ${calculateSuggestedPrice()}</p>
            <p className="text-xs text-gray-600">Based on formula: (Cost + $6 + $6) ÷ 0.75, max $99</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
