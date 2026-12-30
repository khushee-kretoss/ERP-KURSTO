import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/kursto-api'

// Mock products fallback
const mockProducts = [
  {
    id: '1',
    name: 'Sample Product',
    finish: 'Polished',
    size: 'Standard',
    source: 'Infinity',
    buyPriceINR: 0,
    extraCostUSD: 0,
    b2bPriceUSD: 0,
    gstPercent: 18,
    sellingPriceUSD: 10,
    compareAtPrice: 20,
    image: 'https://cdn.shopify.com/s/files/1/1099/9444/3038/files/placeholder.png'
  },
]

export async function GET(request: NextRequest) {
  try {
    const page = request.nextUrl.searchParams.get('page') || '1'
    const limit = request.nextUrl.searchParams.get('limit') || '100'

    const products = await getProducts(parseInt(page), parseInt(limit))

    // If products array is empty, it means API failed or returned no data
    // Return mock products so the page doesn't appear broken
    if (!products || products.length === 0) {
      console.warn('No products from API, using mock fallback')
      return NextResponse.json({ data: mockProducts, success: false })
    }

    // Log first product to verify image field
    if (products.length > 0) {
      console.log('✅ First product with image:', {
        name: products[0].name,
        hasImage: !!products[0].image,
        imageSample: products[0].image ? products[0].image.substring(0, 80) : 'NO IMAGE'
      })
    }

    return NextResponse.json({ data: products, success: true })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { data: mockProducts, success: false },
      { status: 200 }
    )
  }
}
