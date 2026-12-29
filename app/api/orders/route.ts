import { NextRequest, NextResponse } from 'next/server'
import { getOrders } from '@/lib/kursto-api'

export async function GET(request: NextRequest) {
  try {
    const page = request.nextUrl.searchParams.get('page') || '1'
    const limit = request.nextUrl.searchParams.get('limit') || '100'

    const orders = await getOrders(parseInt(page), parseInt(limit))

    return NextResponse.json({ data: orders, success: true })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders', success: false },
      { status: 500 }
    )
  }
}
