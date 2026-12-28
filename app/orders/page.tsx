'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import OrderDetailModal from '@/components/OrderDetailModal'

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
  isSample?: boolean
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-1245',
    date: '2024-04-22',
    customerName: 'John Smith',
    customerEmail: 'john@example.com',
    items: [{ name: 'Brass Knob - Polished', qty: 3, price: 18 }],
    saleAmountUSD: 245.50,
    productCostUSD: 165.00,
    shippingCostUSD: 12.00,
    feeCostUSD: 8.50,
    adCostUSD: 0,
    profitUSD: 60.00,
    status: 'New',
    isSample: true,
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-1244',
    date: '2024-04-21',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah@example.com',
    items: [{ name: 'Door Pull - Brushed', qty: 2, price: 32 }],
    saleAmountUSD: 198.00,
    productCostUSD: 130.00,
    shippingCostUSD: 10.00,
    feeCostUSD: 7.00,
    adCostUSD: 5.00,
    profitUSD: 46.00,
    status: 'Ready to Ship',
    isSample: true,
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-1243',
    date: '2024-04-20',
    customerName: 'Mike Chen',
    customerEmail: 'mike@example.com',
    items: [{ name: 'Wall Hook - Gold', qty: 5, price: 24 }],
    saleAmountUSD: 420.00,
    productCostUSD: 280.00,
    shippingCostUSD: 18.00,
    feeCostUSD: 15.00,
    adCostUSD: 12.00,
    profitUSD: 95.00,
    status: 'Shipped',
    isSample: true,
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-1242',
    date: '2024-04-19',
    customerName: 'Emma Wilson',
    customerEmail: 'emma@example.com',
    items: [{ name: 'Cabinet Handle - Matte', qty: 1, price: 22 }],
    saleAmountUSD: 142.00,
    productCostUSD: 95.00,
    shippingCostUSD: 8.50,
    feeCostUSD: 5.50,
    adCostUSD: 0,
    profitUSD: 33.00,
    status: 'Delivered',
    isSample: true,
  },
  {
    id: '5',
    orderNumber: 'ORD-2024-1241',
    date: '2024-04-18',
    customerName: 'David Brown',
    customerEmail: 'david@example.com',
    items: [{ name: 'Door Knocker - Classic', qty: 1, price: 45 }],
    saleAmountUSD: 275.00,
    productCostUSD: 185.00,
    shippingCostUSD: 15.00,
    feeCostUSD: 10.00,
    adCostUSD: 8.00,
    profitUSD: 57.00,
    status: 'Delivered',
    isSample: true,
  },
]

const statusColors: Record<string, string> = {
  'New': 'bg-blue-100 text-blue-800',
  'Ready to Ship': 'bg-yellow-100 text-yellow-800',
  'Shipped': 'bg-purple-100 text-purple-800',
  'Delivered': 'bg-green-100 text-green-800',
  'Exchange': 'bg-orange-100 text-orange-800',
  'Cancelled': 'bg-red-100 text-red-800',
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>('All')

  const filteredOrders = filterStatus === 'All'
    ? orders
    : orders.filter(o => o.status === filterStatus)

  const statuses = ['All', 'New', 'Ready to Ship', 'Shipped', 'Delivered', 'Exchange', 'Cancelled']

  const totalSales = orders.reduce((sum, o) => sum + o.saleAmountUSD, 0)
  const totalCosts = orders.reduce((sum, o) => sum + (o.productCostUSD + o.shippingCostUSD + o.feeCostUSD + o.adCostUSD), 0)
  const totalProfit = orders.reduce((sum, o) => sum + o.profitUSD, 0)

  return (
    <div className="min-h-screen bg-kursto-light">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 py-4 md:px-8 md:py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-kursto-text mb-1">Orders</h1>
          <p className="text-xs md:text-sm text-gray-500">Track all orders, profit breakdown, and status updates</p>
        </div>
      </div>

      {/* Stats - 4 Columns on Desktop, 2 on Mobile */}
      <div className="px-4 py-4 md:px-8 md:py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-white rounded-lg p-3 md:p-4 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Total Orders</div>
            <div className="text-xl md:text-3xl font-bold text-kursto-brown">{orders.length}</div>
          </div>
          <div className="bg-white rounded-lg p-3 md:p-4 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Total Sales</div>
            <div className="text-xl md:text-3xl font-bold text-kursto-brown">${totalSales.toFixed(0)}</div>
          </div>
          <div className="bg-white rounded-lg p-3 md:p-4 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Total Costs</div>
            <div className="text-xl md:text-3xl font-bold text-loss">${totalCosts.toFixed(0)}</div>
          </div>
          <div className="bg-white rounded-lg p-3 md:p-4 border border-gray-200">
            <div className="text-xs md:text-sm text-gray-600 mb-1">Total Profit</div>
            <div className="text-xl md:text-3xl font-bold text-profit">${totalProfit.toFixed(0)}</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 md:px-8 md:py-4 bg-white border-t border-gray-200">
        <div className="flex overflow-x-auto gap-1 md:gap-2 pb-2">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-2 md:px-3 py-1.5 md:py-2 rounded text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                filterStatus === status
                  ? 'bg-kursto-brown text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {status}
              {status !== 'All' && (
                <span className="ml-1 text-xs">({orders.filter(o => o.status === status).length})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="px-4 py-4 md:px-8 md:py-6">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center text-gray-500 border border-gray-200">
            <p className="text-sm md:text-base">No orders found</p>
          </div>
        ) : (
          <div className="space-y-3 md:space-y-4">
            {filteredOrders.map((order) => {
              const totalCost = order.productCostUSD + order.shippingCostUSD + order.feeCostUSD + order.adCostUSD
              const isLoss = order.profitUSD < 0

              return (
                <button
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className={`w-full text-left bg-white rounded-lg border border-gray-200 p-4 md:p-5 transition-all active:scale-95 ${
                    isLoss ? 'border-red-300 bg-red-50' : 'hover:border-kursto-gold'
                  }`}
                >
                  {/* Top Row - Order # and Status */}
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <div className="font-mono font-bold text-sm md:text-base text-kursto-brown">
                      {order.orderNumber}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </div>

                  {/* Date and Customer */}
                  <div className="mb-3 pb-3 border-b border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">
                      {new Date(order.date).toLocaleDateString()}
                    </div>
                    <div className="font-medium text-sm text-kursto-text">{order.customerName}</div>
                    <div className="text-xs text-gray-500 truncate">{order.customerEmail}</div>
                  </div>

                  {/* Items */}
                  <div className="mb-3 pb-3 border-b border-gray-200">
                    <div className="text-xs text-gray-500 font-semibold mb-1">Items</div>
                    <div className="text-sm text-gray-700">
                      {order.items.length === 1
                        ? `${order.items[0].qty}x ${order.items[0].name}`
                        : `${order.items.length} items`}
                    </div>
                  </div>

                  {/* Financials - 3 Column Grid */}
                  <div className="grid grid-cols-3 gap-2 md:gap-3">
                    <div>
                      <div className="text-xs text-gray-500 mb-0.5">Sale</div>
                      <div className="font-bold text-sm md:text-base text-kursto-text">
                        ${order.saleAmountUSD.toFixed(0)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-0.5">Cost</div>
                      <div className="font-bold text-sm md:text-base text-gray-700">
                        ${totalCost.toFixed(0)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-0.5">Profit</div>
                      <div className={`font-bold text-sm md:text-base ${isLoss ? 'text-loss' : 'text-profit'}`}>
                        ${order.profitUSD.toFixed(0)}
                      </div>
                    </div>
                  </div>

                  {/* Tap Hint */}
                  <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                    <span className="text-xs text-gray-400">Tap for details</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={(newStatus) => {
            setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, status: newStatus } : o))
            setSelectedOrder({ ...selectedOrder, status: newStatus })
          }}
        />
      )}
    </div>
  )
}
