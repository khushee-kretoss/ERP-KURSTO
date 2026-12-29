import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/kursto-api'

export async function GET(request: NextRequest) {
  try {
    const page = request.nextUrl.searchParams.get('page') || '1'
    const limit = request.nextUrl.searchParams.get('limit') || '100'

    const products = await getProducts(parseInt(page), parseInt(limit))

    return NextResponse.json({ data: products, success: true })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products', success: false },
      { status: 500 }
    )
  }
}
