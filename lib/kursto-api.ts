const API_URL = process.env.KURSTO_API_URL
const API_KEY = process.env.KURSTO_API_KEY

export async function fetchKurstoAPI(endpoint: string, params: Record<string, any> = {}) {
  if (!API_URL || !API_KEY) {
    throw new Error('Kursto API credentials not configured')
  }

  const url = new URL(`${API_URL}${endpoint}`)
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, String(value))
  })

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000) // 5 second timeout

    const response = await fetch(url.toString(), {
      signal: controller.signal,
      headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    })

    clearTimeout(timeout)

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Kursto API error:', error)
    throw error
  }
}

const EXCHANGE_RATE = 88.5

function mapCategoryToSource(category: string): string {
  if (category === 'brass') {
    return 'Infinity'
  }
  if (category === 'zinc' || category === 'steel') {
    return 'Club'
  }
  return 'Other'
}

async function fetchCategoryProducts(category: string, page = 1, limit = 100) {
  try {
    const data = await fetchKurstoAPI('/products', { category, page, limit })
    return data.products || []
  } catch (error) {
    console.error(`Failed to fetch ${category} products:`, error)
    return []
  }
}

export async function getProducts(page = 1, limit = 100) {
  try {
    // Fetch products from all categories
    const [brassProducts, zincProducts, steelProducts] = await Promise.all([
      fetchCategoryProducts('brass', page, limit),
      fetchCategoryProducts('zinc', page, limit),
      fetchCategoryProducts('steel', page, limit),
    ])

    const allProducts = [...brassProducts, ...zincProducts, ...steelProducts]

    // Map API response directly to Product format
    return allProducts.map((item: any) => ({
        id: item.id,
        name: item.title,
        finish: 'Polished',
        size: item.productType || '',
        source: mapCategoryToSource(item.category || 'other'),
        buyPriceINR: item.b2bPrice || 0,
        b2bGstPriceINR: item.b2bGstPrice || 0,
        extraCostUSD: 0,
        b2bPriceUSD: item.b2bGstPriceUsd || 0,
        gstPercent: 18,
        sellingPriceUSD: item.sellingPriceUsd || 0,
        compareAtPrice: (item.sellingPriceUsd || 0) * 2,
        image: item.image,
      }
    })
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return []
  }
}

export async function getOrders(page = 1, limit = 100) {
  try {
    const data = await fetchKurstoAPI('/orders', { page, limit })
    const orders = data.data || []

    // Transform API response to Order format
    return orders.map((item: any) => {
      const totalPrice = item.totalPrice || 0
      const cost = totalPrice * 0.4 // Estimate: 40% of sale is cost

      return {
        id: item.id,
        orderNumber: `#${item.orderNumber || item.id.slice(-4)}`,
        date: item.createdAt || new Date().toISOString(),
        customerName: item.customerName || 'Unknown',
        customerEmail: item.customerEmail || '',
        items: item.items || [],
        saleAmountUSD: totalPrice,
        productCostUSD: cost * 0.7,
        shippingCostUSD: cost * 0.2,
        feeCostUSD: cost * 0.1,
        adCostUSD: 0,
        profitUSD: totalPrice - cost,
        status: item.status || 'New',
      }
    })
  } catch (error) {
    console.error('Failed to fetch orders:', error)
    return []
  }
}
