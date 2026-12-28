import { NextRequest, NextResponse } from 'next/server'
import { fetchShopifyData, getOrdersQuery } from '@/lib/shopify'

export async function GET(_request: NextRequest) {
  try {
    const shopifyToken = process.env.SHOPIFY_ACCESS_TOKEN
    const shopifyShop = process.env.SHOPIFY_SHOP

    if (!shopifyToken || !shopifyShop) {
      return NextResponse.json(
        { error: 'Shopify credentials not configured' },
        { status: 400 }
      )
    }

    const data = await fetchShopifyData(
      { shop: shopifyShop, accessToken: shopifyToken },
      getOrdersQuery
    )

    return NextResponse.json(data)
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
