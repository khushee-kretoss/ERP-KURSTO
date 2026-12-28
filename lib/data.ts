export async function fetchRealOrdersData() {
  try {
    const response = await fetch('/api/shopify/orders', {
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error('Failed to fetch orders')
    }

    const data = await response.json()

    if (data.errors) {
      console.error('Shopify errors:', data.errors)
      return null
    }

    return data.data?.orders?.edges || []
  } catch (error) {
    console.error('Error fetching orders:', error)
    return null
  }
}

export function transformShopifyOrdersToAppFormat(shopifyOrders: any[]) {
  return shopifyOrders.map((edge) => {
    const order = edge.node
    const orderNumber = order.name.replace('#', '')
    const customer = order.customer || {}
    const totalPrice = parseFloat(order.totalPriceSet?.shopMoney?.amount || '0')

    return {
      id: order.id,
      orderNumber,
      date: order.createdAt,
      customerName: `${customer.firstName || ''} ${customer.lastName || ''}`.trim(),
      customerEmail: customer.email || 'unknown@email.com',
      saleAmountUSD: totalPrice,
      itemsCount: order.lineItems?.edges?.length || 0,
    }
  })
}

export async function getRealDashboardStats() {
  try {
    const ordersData = await fetchRealOrdersData()

    if (!ordersData || ordersData.length === 0) {
      return null
    }

    const transformedOrders = transformShopifyOrdersToAppFormat(ordersData)

    const totalSales = transformedOrders.reduce((sum, o) => sum + o.saleAmountUSD, 0)
    const totalOrders = transformedOrders.length

    return {
      totalSales: parseFloat(totalSales.toFixed(2)),
      totalOrders,
      orders: transformedOrders.slice(0, 10), // Last 10 orders
    }
  } catch (error) {
    console.error('Error getting dashboard stats:', error)
    return null
  }
}
