const API_URL = process.env.KURSTO_API_URL
const API_KEY = process.env.KURSTO_API_KEY

// Google Sheets CSV export URLs for B2B pricing
const INFINITY_SHEET_ID = '170_-b_vUamW9dbLMtGtA057Bg321X_Q4igoUyiqq-mY' // Brass
const CLUB_SHEET_ID = '1XPXv_kLCdaVESZpGMKG1TGR-n2ENFJDhnBWLYzSFc14' // Zinc & Steel

const INFINITY_CSV_URL = `https://docs.google.com/spreadsheets/d/${INFINITY_SHEET_ID}/export?format=csv&gid=0`
const CLUB_CSV_URL = `https://docs.google.com/spreadsheets/d/${CLUB_SHEET_ID}/export?format=csv&gid=0`

// Cache for pricing data
let pricingCache: Map<string, number> | null = null
let productNameCache: Map<string, number> | null = null // Cache by product name only

async function fetchPricingData() {
  if (pricingCache) return pricingCache

  try {
    pricingCache = new Map()
    productNameCache = new Map()

    // Fetch both sheets in parallel with timeout
    const fetchWithTimeout = async (url: string, timeout = 5000): Promise<Response | null> => {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), timeout)
        const response = await fetch(url, { signal: controller.signal })
        clearTimeout(timeoutId)
        return response
      } catch (e) {
        console.error(`Fetch failed for ${url}:`, (e as Error).message)
        return null
      }
    }

    const [infinityResponse, clubResponse] = await Promise.all([
      fetchWithTimeout(INFINITY_CSV_URL),
      fetchWithTimeout(CLUB_CSV_URL),
    ])

    // Parse Infinity (Brass) sheet
    if (infinityResponse && infinityResponse.ok) {
      const csv = await infinityResponse.text()
      const lines = csv.trim().split('\n')
      let infinityCount = 0
      for (let i = 1; i < lines.length; i++) {
        const cells = lines[i].split('\t').map(cell => cell.trim().replace(/^"(.*)"$/, '$1'))
        if (cells.length >= 4) {
          const productName = cells[1]
          const size = cells[2]
          const b2bPriceINR = parseInt(cells[3].replace(/[^\d]/g, ''), 10)
          if (productName && size && !isNaN(b2bPriceINR)) {
            const key = `${productName}|${size}`
            pricingCache.set(key, b2bPriceINR)

            // Also store by name only (use first price found)
            if (!productNameCache!.has(productName)) {
              productNameCache!.set(productName, b2bPriceINR)
            }
            infinityCount++
          }
        }
      }
      console.log(`Infinity sheet loaded: ${infinityCount} products`)
    } else if (infinityResponse) {
      console.error('Infinity sheet response not ok:', infinityResponse.status)
    }

    // Parse Club (Zinc & Steel) sheet
    if (clubResponse && clubResponse.ok) {
      const csv = await clubResponse.text()
      const lines = csv.trim().split('\n')
      let clubCount = 0
      for (let i = 1; i < lines.length; i++) {
        const cells = lines[i].split('\t').map(cell => cell.trim().replace(/^"(.*)"$/, '$1'))
        if (cells.length >= 7) {
          const productName = cells[1]
          const size = cells[5]
          const b2bPriceINR = parseInt(cells[6].replace(/[^\d]/g, ''), 10)
          if (productName && size && !isNaN(b2bPriceINR)) {
            const key = `${productName}|${size}`
            pricingCache.set(key, b2bPriceINR)

            // Also store by name only (use first price found)
            if (!productNameCache!.has(productName)) {
              productNameCache!.set(productName, b2bPriceINR)
            }
            clubCount++
          }
        }
      }
      console.log(`Club sheet loaded: ${clubCount} products`)
    } else if (clubResponse) {
      console.error('Club sheet response not ok:', clubResponse.status)
    }

    console.log(`Total pricing cache: ${pricingCache.size} products by size, ${productNameCache!.size} unique products by name`)
    return pricingCache
  } catch (error) {
    console.error('Failed to fetch pricing data from Google Sheets:', error)
    return new Map()
  }
}

function getPricingKey(title: string, size: string): number | null {
  if (!pricingCache) return null
  const key = `${title}|${size}`
  const result = pricingCache.get(key)
  if (!result) {
    // Try partial matching for debugging
    console.debug(`Price not found for: "${key}"`)
  }
  return result || null
}

function getPricingByName(title: string): number | null {
  if (!productNameCache) return null
  return productNameCache.get(title) || null
}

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
    // Fetch pricing data from Google Sheet first
    await fetchPricingData()

    // Fetch products from all categories
    const [brassProducts, zincProducts, steelProducts] = await Promise.all([
      fetchCategoryProducts('brass', page, limit),
      fetchCategoryProducts('zinc', page, limit),
      fetchCategoryProducts('steel', page, limit),
    ])

    const allProducts = [...brassProducts, ...zincProducts, ...steelProducts]

    // Transform API response to Product format
    return allProducts.map((item: any) => {
      const sellingPriceUSD = item.maxPrice || item.minPrice || 0
      const source = mapCategoryToSource(item.category || 'other')

      // Log image fields to debug
      if (item.image || item.imageUrl || item.photo || item.photos || item.thumbnail) {
        console.log(`📸 ${item.title}:`, {
          image: item.image,
          imageUrl: item.imageUrl,
          photo: item.photo,
          photos: item.photos,
          thumbnail: item.thumbnail,
          image_url: item.image_url,
          featured_image: item.featured_image,
          src: item.src
        })
      }

      // Try to get real B2B price from Google Sheets
      let buyPriceINR = getPricingKey(item.title, item.productType)

      // If not found with productType, try matching by product name only
      if (buyPriceINR === null) {
        buyPriceINR = getPricingByName(item.title)
        if (buyPriceINR !== null) {
          console.log(`✓ Club product matched by name: "${item.title}" = ₹${buyPriceINR}`)
        }
      }

      // If still not found, try with other size formats
      if (buyPriceINR === null && item.variants && item.variants.length > 0) {
        for (const variant of item.variants) {
          buyPriceINR = getPricingKey(item.title, variant.size)
          if (buyPriceINR !== null) {
            console.debug(`Found price via variant: ${item.title} | ${variant.size}`)
            break
          }
        }
      }

      // Only create full pricing if B2B price exists in sheets
      if (buyPriceINR !== null) {
        const b2bWithGstINR = Math.round(buyPriceINR * 1.18)
        const b2bPriceUSD = b2bWithGstINR / EXCHANGE_RATE

        return {
          id: item.id,
          name: item.title,
          finish: 'Polished',
          size: item.productType || '',
          source,
          buyPriceINR,
          extraCostUSD: 0,
          b2bPriceUSD,
          gstPercent: 18,
          sellingPriceUSD,
          compareAtPrice: sellingPriceUSD * 2,
          image: item.image || item.imageUrl || item.image_url || item.photo || (item.photos && item.photos[0]) || item.thumbnail || item.src || item.featured_image,
        }
      } else {
        // Product not in sheet - only show selling price
        return {
          id: item.id,
          name: item.title,
          finish: 'Polished',
          size: item.productType || '',
          source,
          buyPriceINR: 0,
          extraCostUSD: 0,
          b2bPriceUSD: 0,
          gstPercent: 18,
          sellingPriceUSD,
          compareAtPrice: sellingPriceUSD * 2,
          image: item.image || item.imageUrl || item.image_url || item.photo || (item.photos && item.photos[0]) || item.thumbnail || item.src || item.featured_image,
        }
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
