'use client'

import { X, ExternalLink } from 'lucide-react'

interface Product {
  id: string
  name: string
  finish: string
  size: string
  source?: string
  buyPriceINR: number
  extraCostUSD: number
  b2bPriceUSD: number
  gstPercent: number
  sellingPriceUSD: number
  compareAtPrice: number
  image?: string
  productUrl?: string
}

interface ProductDetailSidebarProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export default function ProductDetailSidebar({ product, isOpen, onClose }: ProductDetailSidebarProps) {
  if (!isOpen || !product) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-screen w-96 bg-white shadow-xl z-50 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b bg-white z-10">
          <h2 className="text-xl font-bold text-kursto-text">Product Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Product Image */}
          {product.image && (
            <div className="relative w-full h-64 bg-slate-100 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Product Name */}
          <div>
            <h3 className="text-2xl font-bold text-kursto-text mb-2">{product.name}</h3>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {product.source || 'Unknown'}
              </span>
              {product.productUrl && (
                <a
                  href={product.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-kursto-primary"
                  title="Open product on Kursto website"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Specifications */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-700">Specifications</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 p-3 rounded">
                <p className="text-xs text-slate-600 mb-1">Finish</p>
                <p className="font-medium text-slate-900">{product.finish}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded">
                <p className="text-xs text-slate-600 mb-1">Size</p>
                <p className="font-medium text-slate-900">{product.size}</p>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-700">Pricing (B2B)</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                <span className="text-slate-600">Cost (INR)</span>
                <span className="font-bold text-slate-900">₹{product.buyPriceINR}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                <span className="text-slate-600">Cost + {product.gstPercent}% GST (INR)</span>
                <span className="font-bold text-slate-900">₹{Math.round(product.buyPriceINR * 1.18)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                <span className="text-slate-600">Cost + GST (USD)</span>
                <span className="font-bold text-slate-900">${product.b2bPriceUSD.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Selling Price & Profit */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-700">Selling & Profit</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
                <span className="text-slate-600">Selling Price (USD)</span>
                <span className="font-bold text-green-700">${product.sellingPriceUSD.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded border border-blue-200">
                <span className="text-slate-600">Profit (USD)</span>
                <span className="font-bold text-blue-700">
                  ${(product.sellingPriceUSD - product.b2bPriceUSD).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded border border-purple-200">
                <span className="text-slate-600">Margin %</span>
                <span className="font-bold text-purple-700">
                  {product.b2bPriceUSD > 0
                    ? ((((product.sellingPriceUSD - product.b2bPriceUSD) / product.sellingPriceUSD) * 100).toFixed(1))
                    : '0'}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
