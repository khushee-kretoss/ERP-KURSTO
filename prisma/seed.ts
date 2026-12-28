import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Sample Products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Brass Knob - Polished',
        finish: 'Polished',
        size: '1.25"',
        buyPriceINR: new Decimal(185),
        extraCostUSD: new Decimal(1.5),
        sellingPriceUSD: new Decimal(18),
        platform: 'Shopify',
        stock: 45,
        compareAtPrice: new Decimal(32),
        isSample: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Door Pull - Brushed',
        finish: 'Brushed',
        size: '3.75"',
        buyPriceINR: new Decimal(320),
        extraCostUSD: new Decimal(2.0),
        sellingPriceUSD: new Decimal(32),
        platform: 'Shopify',
        stock: 28,
        compareAtPrice: new Decimal(58),
        isSample: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Wall Hook - Gold',
        finish: 'Gold',
        size: '2"',
        buyPriceINR: new Decimal(245),
        extraCostUSD: new Decimal(1.75),
        sellingPriceUSD: new Decimal(24),
        platform: 'Etsy',
        stock: 12,
        compareAtPrice: new Decimal(42),
        isSample: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Cabinet Handle - Matte',
        finish: 'Matte',
        size: '2.5"',
        buyPriceINR: new Decimal(210),
        extraCostUSD: new Decimal(1.5),
        sellingPriceUSD: new Decimal(22),
        platform: 'Shopify',
        stock: 56,
        compareAtPrice: new Decimal(39),
        isSample: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Door Knocker - Classic',
        finish: 'Polished',
        size: '4"',
        buyPriceINR: new Decimal(425),
        extraCostUSD: new Decimal(3.0),
        sellingPriceUSD: new Decimal(45),
        platform: 'Amazon',
        stock: 15,
        compareAtPrice: new Decimal(78),
        isSample: true,
      },
    }),
  ])

  // Sample Orders
  const orders = await Promise.all([
    prisma.order.create({
      data: {
        orderNumber: 'ORD-2024-1240',
        customerName: 'John Smith',
        customerEmail: 'john@example.com',
        saleAmountUSD: new Decimal(245),
        productCostUSD: new Decimal(165),
        shippingCostUSD: new Decimal(12),
        feeCostUSD: new Decimal(8),
        adCostUSD: new Decimal(0),
        profitUSD: new Decimal(60),
        status: 'Ready to ship',
        isSample: true,
        items: {
          create: [
            {
              productId: products[0].id,
              quantity: 3,
              priceUSD: new Decimal(18),
            },
            {
              productId: products[1].id,
              quantity: 2,
              priceUSD: new Decimal(32),
            },
          ],
        },
      },
    }),
    prisma.order.create({
      data: {
        orderNumber: 'ORD-2024-1241',
        customerName: 'Sarah Johnson',
        customerEmail: 'sarah@example.com',
        saleAmountUSD: new Decimal(198),
        productCostUSD: new Decimal(130),
        shippingCostUSD: new Decimal(10),
        feeCostUSD: new Decimal(7),
        adCostUSD: new Decimal(5),
        profitUSD: new Decimal(46),
        status: 'New',
        isSample: true,
        items: {
          create: [
            {
              productId: products[2].id,
              quantity: 2,
              priceUSD: new Decimal(24),
            },
          ],
        },
      },
    }),
    prisma.order.create({
      data: {
        orderNumber: 'ORD-2024-1242',
        customerName: 'Mike Chen',
        customerEmail: 'mike@example.com',
        saleAmountUSD: new Decimal(420),
        productCostUSD: new Decimal(280),
        shippingCostUSD: new Decimal(18),
        feeCostUSD: new Decimal(15),
        adCostUSD: new Decimal(12),
        profitUSD: new Decimal(95),
        status: 'Shipped',
        isSample: true,
        items: {
          create: [
            {
              productId: products[3].id,
              quantity: 5,
              priceUSD: new Decimal(22),
            },
          ],
        },
      },
    }),
  ])

  // Sample Expenses
  await Promise.all([
    prisma.expense.create({
      data: {
        date: new Date('2024-04-15'),
        type: 'Meta Ads',
        platform: 'Meta',
        amountUSD: new Decimal(450),
        note: 'Facebook and Instagram ads',
        isSample: true,
      },
    }),
    prisma.expense.create({
      data: {
        date: new Date('2024-04-18'),
        type: 'Google Ads',
        platform: 'Google',
        amountUSD: new Decimal(320),
        note: 'Google Shopping ads',
        isSample: true,
      },
    }),
    prisma.expense.create({
      data: {
        date: new Date('2024-04-20'),
        type: 'Packaging',
        amountUSD: new Decimal(380),
        note: 'Boxes and bubble wrap',
        isSample: true,
      },
    }),
    prisma.expense.create({
      data: {
        date: new Date('2024-04-22'),
        type: 'Software',
        amountUSD: new Decimal(99),
        note: 'Monthly Shopify plan',
        isSample: true,
      },
    }),
  ])

  // Email Templates
  const emailTemplates = [
    {
      key: 'order_confirmed',
      name: 'Order Confirmed',
      subject: 'Your KURSTO Order Confirmed - {{orderNumber}}',
      order: 1,
    },
    {
      key: 'ready_to_ship',
      name: 'Ready to Ship',
      subject: 'Your KURSTO Order Is Being Prepared - {{orderNumber}}',
      order: 2,
    },
    {
      key: 'shipped',
      name: 'Shipped with Tracking',
      subject: 'Your KURSTO Order Has Shipped - {{trackingNumber}}',
      order: 3,
    },
    {
      key: 'out_for_delivery',
      name: 'Out for Delivery',
      subject: 'Your KURSTO Order Is Out for Delivery Today',
      order: 4,
    },
    {
      key: 'delivered',
      name: 'Delivered with Care Tips',
      subject: 'Your KURSTO Order Has Arrived! Installation Guide Inside',
      order: 5,
    },
    {
      key: 'review_request',
      name: 'Review Request',
      subject: 'Share Your KURSTO Experience - Exclusive Discount Inside',
      order: 6,
    },
    {
      key: 'exchange_received',
      name: 'Exchange Request Received',
      subject: 'We Got Your Exchange Request - Here\'s Next',
      order: 7,
    },
    {
      key: 'abandoned_cart',
      name: 'Abandoned Cart',
      subject: 'You Left Something Behind - Use FLAT10 for 10% Off',
      order: 8,
    },
    {
      key: 'welcome_subscriber',
      name: 'Welcome Subscriber',
      subject: 'Welcome to KURSTO - Exclusive Discount Inside',
      order: 9,
    },
    {
      key: 'trade_welcome',
      name: 'Trade Program Welcome',
      subject: 'Welcome to KURSTO Trade Program - Special Pricing Inside',
      order: 10,
    },
    {
      key: 'come_back',
      name: 'Come Back',
      subject: 'We Miss You - 15% Off Your Next KURSTO Order',
      order: 11,
    },
  ]

  for (const template of emailTemplates) {
    await prisma.emailTemplate.create({
      data: {
        ...template,
        htmlBody: `<div style="background-color: #f5f0e8; padding: 20px;">
          <div style="background: white; max-width: 600px; margin: 0 auto; border: 1px solid #d4a05a;">
            <div style="text-align: center; padding: 20px; background: #f5f0e8;">
              <h1 style="font-family: 'Racing Sans One', cursive; color: #8a4b25; margin: 0;">KURSTO</h1>
            </div>
            <div style="padding: 30px; color: #2e2118;">
              <p>Sample template for: ${template.name}</p>
            </div>
            <div style="background: #f5f0e8; padding: 20px; text-align: center; font-size: 12px; color: #666;">
              <p>hello@kursto.com | +1 (463) 296-4515 | kursto.com</p>
              <p>Team KURSTO</p>
            </div>
          </div>
        </div>`,
        textBody: `${template.name}\n\nTeam KURSTO\nhello@kursto.com | +1 (463) 296-4515 | kursto.com`,
      },
    })
  }

  // Settings
  await prisma.settings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      exchangeRateUSD2INR: new Decimal(88.5),
      paymentFeePercent: new Decimal(2.9),
      freeShippingThreshold: new Decimal(199),
      businessName: 'LA CONSULTING ONE LLC',
      businessEmail: 'hello@kursto.com',
      businessPhone: '+1 (463) 296-4515',
    },
  })

  console.log('✅ Database seeded successfully!')
  console.log(`✅ Created ${products.length} products`)
  console.log(`✅ Created ${orders.length} orders`)
  console.log(`✅ Created ${emailTemplates.length} email templates`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

// Add Decimal import
import { Decimal } from '@prisma/client/runtime/library'
