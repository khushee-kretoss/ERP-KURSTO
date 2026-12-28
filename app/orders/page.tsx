'use client'

import { useState } from 'react'
import { ChevronRight, ChevronDown } from 'lucide-react'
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
    orderNumber: '#1012',
    date: '2026-12-19',
    customerName: 'Peter Balboni',
    customerEmail: 'peter.balboni@email.com',
    items: [{ name: 'Calen Brass Wall Hook', qty: 1, price: 12.00 }],
    saleAmountUSD: 21.99,
    productCostUSD: 4.40,
    shippingCostUSD: 9.99,
    feeCostUSD: 0.94,
    adCostUSD: 0,
    profitUSD: 6.66,
    status: 'New',
  },
  {
    id: '2',
    orderNumber: '#1011',
    date: '2026-12-14',
    customerName: 'Ford Hale',
    customerEmail: 'ford.hale@email.com',
    items: [{ name: 'Alpha Half Round Brass Cabinet Pull (Gold/Large)', qty: 2, price: 24.50 }],
    saleAmountUSD: 58.99,
    productCostUSD: 16.48,
    shippingCostUSD: 9.99,
    feeCostUSD: 2.01,
    adCostUSD: 0,
    profitUSD: 30.51,
    status: 'Ready to Ship',
  },
  {
    id: '3',
    orderNumber: '#1010',
    date: '2026-12-11',
    customerName: 'Nancy Bucy',
    customerEmail: 'nancy.bucy@email.com',
    items: [{ name: 'Lumos Solid Brass Ball Knob', qty: 4, price: 10.78 }],
    saleAmountUSD: 52.12,
    productCostUSD: 11.48,
    shippingCostUSD: 9.00,
    feeCostUSD: 1.81,
    adCostUSD: 0,
    profitUSD: 29.83,
    status: 'Delivered',
  },
  {
    id: '4',
    orderNumber: '#1009',
    date: '2026-12-11',
    customerName: 'Ford Hale',
    customerEmail: 'ford.hale@email.com',
    items: [
      { name: 'Bloom Edge Lip Pull (Gold/Small 25mm)', qty: 2, price: 8.82 },
      { name: 'Bloom Edge Lip Pull (Antique/XL 178mm)', qty: 2, price: 11.76 },
      { name: 'Bloom Edge Lip Pull (Gold/XL 178mm)', qty: 2, price: 11.76 },
    ],
    saleAmountUSD: 73.68,
    productCostUSD: 21.06,
    shippingCostUSD: 9.00,
    feeCostUSD: 2.44,
    adCostUSD: 0,
    profitUSD: 41.18,
    status: 'Ready to Ship',
  },
  {
    id: '5',
    orderNumber: '#1015',
    date: '2026-12-26',
    customerName: 'Vanessa Lindsay',
    customerEmail: 'vanessa.lindsay@email.com',
    items: [{ name: 'Nova Knurled Brass Towel Holder', qty: 1, price: 19.00 }],
    saleAmountUSD: 28.99,
    productCostUSD: 10.92,
    shippingCostUSD: 9.99,
    feeCostUSD: 1.31,
    adCostUSD: 0,
    profitUSD: 6.77,
    status: 'New',
  },
]

const statusColors: Record<string, string> = {
  'New': 'bg-amber-100 text-amber-800',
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
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  const getBaseProductName = (name: string) => {
    return name.split(/\s*\(.*\)\s*$/)[0].trim()
  }

  const groupItemsByProduct = (items: Array<{ name: string; qty: number; price: number }>) => {
    const grouped: Record<string, Array<{ name: string; qty: number; price: number }>> = {}
    items.forEach(item => {
      const baseName = getBaseProductName(item.name)
      if (!grouped[baseName]) grouped[baseName] = []
      grouped[baseName].push(item)
    })
    return Object.entries(grouped).map(([baseName, variants]) => ({
      baseName,
      variants,
      totalQty: variants.reduce((sum, v) => sum + v.qty, 0),
    }))
  }

  const toggleExpanded = (e: React.MouseEvent, key: string) => {
    e.stopPropagation()
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(key)) newExpanded.delete(key)
    else newExpanded.add(key)
    setExpandedItems(newExpanded)
  }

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
                    <div className="text-xs text-gray-500 font-semibold mb-2">Items</div>
                    <div className="space-y-2">
                      {groupItemsByProduct(order.items).map((group, idx) => {
                        const isExpanded = expandedItems.has(`${order.id}-${idx}`)
                        const hasVariants = group.variants.length > 1

                        return (
                          <div key={idx}>
                            {hasVariants ? (
                              <button
                                onClick={(e) => toggleExpanded(e, `${order.id}-${idx}`)}
                                className="w-full text-left flex items-center gap-2 hover:bg-gray-50 px-2 py-1 rounded transition-colors"
                              >
                                <div className="text-xs text-gray-500">
                                  {isExpanded ? (
                                    <ChevronDown className="w-3.5 h-3.5" />
                                  ) : (
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  )}
                                </div>
                                <div className="text-sm text-gray-700">
                                  {group.totalQty}x {group.baseName}
                                </div>
                              </button>
                            ) : (
                              <div className="text-sm text-gray-700 px-2 py-1">
                                {group.variants[0].qty}x {group.baseName}
                              </div>
                            )}

                            {isExpanded && hasVariants && (
                              <div className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-2">
                                {group.variants.map((variant, vIdx) => (
                                  <div key={vIdx} className="text-xs text-gray-600">
                                    {variant.qty}x {variant.name.includes('(') ? variant.name.match(/\((.*?)\)/)?.[1] : 'Standard'}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )
                      })}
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
