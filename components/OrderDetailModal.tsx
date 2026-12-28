'use client'

import { useState } from 'react'
import { X, Send } from 'lucide-react'

interface Order {
  id: string
  orderNumber: string
  date: string
  customerName: string
  customerEmail: string
  items: Array<{ name: string; qty: number; price: number }>
  saleAmountUSD: number
  productCostUSD: number
  shippingCostUSD: number
  feeCostUSD: number
  adCostUSD: number
  profitUSD: number
  status: 'New' | 'Ready to Ship' | 'Shipped' | 'Delivered' | 'Exchange' | 'Cancelled'
}

interface OrderDetailModalProps {
  order: Order
  onClose: () => void
  onStatusChange: (newStatus: Order['status']) => void
}

const statusOptions: Order['status'][] = ['New', 'Ready to Ship', 'Shipped', 'Delivered', 'Exchange', 'Cancelled']

export default function OrderDetailModal({ order, onClose, onStatusChange }: OrderDetailModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<Order['status'] | null>(null)
  const [showEmailPreview, setShowEmailPreview] = useState(false)

  const totalCost = order.productCostUSD + order.shippingCostUSD + order.feeCostUSD + order.adCostUSD
  const isLoss = order.profitUSD < 0

  const handleStatusChange = (newStatus: Order['status']) => {
    setSelectedStatus(newStatus)
    setShowEmailPreview(true)
  }

  const handleConfirmStatusChange = () => {
    if (selectedStatus) {
      onStatusChange(selectedStatus)
      setShowEmailPreview(false)
      setSelectedStatus(null)
    }
  }

  if (showEmailPreview && selectedStatus) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50">
        <div className="bg-white w-full md:max-w-2xl rounded-t-2xl md:rounded-lg max-h-screen overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 md:px-6 md:py-5 flex justify-between items-start gap-3">
            <div className="flex-1">
              <h2 className="text-lg md:text-xl font-bold text-kursto-text">Send Email</h2>
              <p className="text-xs md:text-sm text-gray-500 mt-1">Order status will be updated to: {selectedStatus}</p>
            </div>
            <button onClick={() => setShowEmailPreview(false)} className="p-2 hover:bg-gray-100 rounded flex-shrink-0">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 md:p-6 space-y-4">
            <div className="bg-gray-50 rounded p-3 md:p-4">
              <p className="text-xs md:text-sm text-gray-600">To: <span className="font-semibold text-kursto-text">{order.customerEmail}</span></p>
            </div>

            <div className="bg-white border border-gray-200 rounded p-4 md:p-5">
              <p className="text-xs md:text-sm text-gray-700">Hi {order.customerName},</p>
              <p className="text-xs md:text-sm text-gray-700 mt-3">Your order {order.orderNumber} has been updated to: <span className="font-bold text-kursto-brown">{selectedStatus}</span></p>
              <p className="text-xs md:text-sm text-gray-700 mt-2">We'll notify you with tracking information when it ships.</p>
            </div>

            <div className="flex flex-col-reverse md:flex-row gap-2 md:gap-3 pt-3 border-t border-gray-200">
              <button onClick={() => setShowEmailPreview(false)} className="btn-secondary text-sm py-2">
                Cancel
              </button>
              <button onClick={handleConfirmStatusChange} className="btn-primary text-sm py-2 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Send & Update
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50">
      <div className="bg-white w-full md:max-w-2xl rounded-t-2xl md:rounded-lg max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 md:px-6 md:py-4 flex justify-between items-start gap-3">
          <h2 className="text-lg md:text-xl font-bold text-kursto-text">{order.orderNumber}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6 space-y-4 md:space-y-6">
          {/* Customer Info */}
          <div>
            <div className="mb-3">
              <div className="text-sm md:text-base font-semibold text-kursto-text">{order.customerName}</div>
              <div className="text-xs md:text-sm text-gray-500">{order.customerEmail}</div>
              <div className="text-xs md:text-sm text-gray-500">Order placed: {new Date(order.date).toLocaleDateString()}</div>
            </div>

            {/* Items */}
            <div className="bg-gray-50 rounded p-3 md:p-4">
              <div className="text-xs md:text-sm font-semibold text-kursto-text mb-2">Items</div>
              <div className="space-y-1 md:space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs md:text-sm">
                    <span className="truncate pr-2">{item.qty}x {item.name}</span>
                    <span className="font-medium flex-shrink-0">${(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Profit Breakdown */}
          <div className="bg-kursto-cream border border-kursto-gold/50 rounded p-3 md:p-4">
            <h3 className="text-sm md:text-base font-semibold text-kursto-text mb-3">Profit Breakdown</h3>
            <div className="space-y-2 md:space-y-3">
              <div className="flex justify-between text-xs md:text-sm pb-2 border-b border-kursto-gold/30">
                <span className="text-gray-700">Sale Amount</span>
                <span className="font-semibold text-kursto-text flex-shrink-0">${order.saleAmountUSD.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xs md:text-sm pb-2 border-b border-kursto-gold/30">
                <span className="text-gray-700">− Product Cost</span>
                <span className="font-semibold flex-shrink-0">−${order.productCostUSD.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xs md:text-sm pb-2 border-b border-kursto-gold/30">
                <span className="text-gray-700">− Shipping Cost</span>
                <span className="font-semibold flex-shrink-0">−${order.shippingCostUSD.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xs md:text-sm pb-2 border-b border-kursto-gold/30">
                <span className="text-gray-700">− Payment Fees</span>
                <span className="font-semibold flex-shrink-0">−${order.feeCostUSD.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xs md:text-sm pb-2 md:pb-3 border-b-2 border-kursto-gold">
                <span className="text-gray-700">− Ad Cost</span>
                <span className="font-semibold flex-shrink-0">−${order.adCostUSD.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-2">
                <span className="font-bold text-sm md:text-base text-kursto-text">Total Profit</span>
                <span className={`font-bold text-base md:text-lg flex-shrink-0 ${isLoss ? 'text-loss' : 'text-profit'}`}>
                  ${order.profitUSD.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Status Change */}
          <div>
            <label className="text-sm md:text-base font-semibold text-kursto-text mb-3 block">Update Status</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
              {statusOptions.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={status === order.status}
                  className={`p-2 md:p-3 rounded text-xs md:text-sm font-medium transition-all ${
                    status === order.status
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white border-2 border-gray-200 text-kursto-text hover:border-kursto-brown'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">Changing status will send an email to {order.customerName}.</p>
          </div>

          {/* Close Button */}
          <div className="pt-3 md:pt-4 border-t border-gray-200">
            <button onClick={onClose} className="btn-secondary w-full text-sm py-2">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
