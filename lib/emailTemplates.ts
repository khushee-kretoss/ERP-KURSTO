export interface EmailTemplate {
  id: string
  key: string
  name: string
  category: 'Order Journey' | 'Marketing' | 'Trade & B2B'
  order: number
  subject: string
  htmlBody: string
  description: string
}

export const emailTemplates: EmailTemplate[] = [
  // Order Journey
  {
    id: '1',
    key: 'order_thank_you',
    name: 'Order Thank You',
    category: 'Order Journey',
    order: 1,
    subject: 'Thank you for your order',
    description: 'Sent immediately after order confirmation. Includes order summary and what happens next.',
    htmlBody: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Thank you for your order</title>
<style>
  @media only screen and (max-width:620px){
    .container{width:100% !important}
    .px{padding-left:24px !important;padding-right:24px !important}
    .col{display:block !important;width:100% !important;padding:0 0 14px 0 !important}
    .h1{font-size:30px !important;line-height:36px !important}
    .btn a{display:block !important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:#efe8e1;">
<div style="display:none;max-height:0;overflow:hidden;color:#efe8e1;">Your KURSTO order is confirmed. Here's what happens next.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#efe8e1;">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#fbf8f5;">
  <tr><td class="px" style="padding:30px 40px 22px 40px;border-bottom:1px solid #e6dcd2;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td><div style="font-family:Georgia,serif;font-size:28px;color:#2a2522;font-weight:bold;">KURSTO</div></td>
    </tr></table>
  </td></tr>
  <tr><td class="px" style="padding:40px 40px 10px 40px;">
    <p style="margin:0 0 14px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#9a4f23;">Order confirmed</p>
    <h1 class="h1" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:36px;line-height:42px;color:#2a2522;">Thank you for your order.</h1>
    <div style="width:56px;height:3px;background:#9a4f23;margin:22px 0 0 0;line-height:3px;font-size:0;">&nbsp;</div>
  </td></tr>
  <tr><td class="px" style="padding:24px 40px 8px 40px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:25px;color:#4a423d;">
    <p style="margin:0 0 16px 0;">Hi [First Name],</p>
    <p style="margin:0;">Thank you for choosing KURSTO. We've received your order and our team is getting your solid brass hardware ready to ship. We'll email you a tracking link as soon as it's on its way.</p>
  </td></tr>
  <tr><td class="px" style="padding:28px 40px 8px 40px;">
    <p style="margin:0 0 14px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#9a4f23;">Order summary</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #e6dcd2;">
      <tr><td style="padding:16px 0;border-bottom:1px solid #e6dcd2;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="76" valign="top" style="background:#e6dcd2;width:64px;height:64px;"></td>
          <td valign="top" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#4a423d;">
            <span style="font-family:Georgia,serif;font-size:16px;color:#2a2522;">[Product name]</span><br>
            Qty: [Qty]</td>
          <td valign="top" align="right" style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#2a2522;white-space:nowrap;">$[Price]</td>
        </tr></table>
      </td></tr>
      <tr><td style="padding:14px 0 0 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:24px;color:#4a423d;">
          <tr><td>Total</td><td align="right" style="font-family:Georgia,serif;font-size:17px;color:#2a2522;">$[Total]</td></tr>
        </table>
      </td></tr>
    </table>
  </td></tr>
  <tr><td class="px" align="center" style="padding:34px 40px 10px 40px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="btn"><tr>
      <td align="center" bgcolor="#9a4f23" style="background:#9a4f23;">
        <a href="https://kursto.com" style="display:inline-block;padding:15px 34px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:2px;color:#ffffff;text-decoration:none;text-transform:uppercase;">View Your Order</a>
      </td>
    </tr></table>
  </td></tr>
  <tr><td class="px" style="padding:30px 40px 34px 40px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:24px;color:#4a423d;">
    <p style="margin:0 0 6px 0;">Questions? Reply to this email.</p>
    <p style="margin:0;">Warm regards,<br><strong style="font-family:Georgia,serif;font-size:17px;color:#2a2522;">Team KURSTO</strong></p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`,
  },
  {
    id: '2',
    key: 'order_being_prepared',
    name: 'Order Being Prepared',
    category: 'Order Journey',
    order: 2,
    subject: 'Your KURSTO order is being prepared',
    description: 'Sent when order enters fulfillment. Gives customer confirmation.',
    htmlBody: `Order is being carefully prepared for shipment.`,
  },
  {
    id: '3',
    key: 'order_confirmation',
    name: 'Order Confirmation',
    category: 'Order Journey',
    order: 3,
    subject: 'Order Confirmation - KURSTO',
    description: 'Double confirmation of order details.',
    htmlBody: `Your order has been confirmed.`,
  },
  {
    id: '4',
    key: 'order_shipped',
    name: 'Order Shipped',
    category: 'Order Journey',
    order: 4,
    subject: 'Your KURSTO order has shipped',
    description: 'Sent when package leaves warehouse with tracking number.',
    htmlBody: `Your order is on its way! Click below to track your package.`,
  },
  {
    id: '5',
    key: 'order_delivered',
    name: 'Order Delivered',
    category: 'Order Journey',
    order: 5,
    subject: 'Your KURSTO order has arrived',
    description: 'Sent on delivery with installation tips.',
    htmlBody: `Your hardware has arrived. Here are installation tips.`,
  },

  // Marketing
  {
    id: '6',
    key: 'subscriber_welcome',
    name: 'Welcome Email (10% Off)',
    category: 'Marketing',
    order: 1,
    subject: 'Welcome to KURSTO - 10% off your first order',
    description: 'Welcome email for new subscribers with exclusive discount code.',
    htmlBody: `Welcome to KURSTO! Use code WELCOME10 for 10% off.`,
  },
  {
    id: '7',
    key: 'abandoned_cart',
    name: 'Abandoned Cart',
    category: 'Marketing',
    order: 2,
    subject: 'You left something behind - 10% off inside',
    description: 'Recovery email for abandoned shopping carts.',
    htmlBody: `You left items in your cart. Here's 10% off to complete your purchase.`,
  },
  {
    id: '8',
    key: 'review_request',
    name: 'Review Request (Post-Delivery)',
    category: 'Marketing',
    order: 3,
    subject: 'Share your KURSTO experience - help others decide',
    description: 'Sent 7 days after delivery requesting product review.',
    htmlBody: `We'd love to hear about your KURSTO hardware! Share your review.`,
  },

  // Trade & B2B
  {
    id: '9',
    key: 'trade_welcome',
    name: 'Trade Program Welcome',
    category: 'Trade & B2B',
    order: 1,
    subject: 'Welcome to KURSTO Trade Program',
    description: 'Introduction to wholesale/trade pricing program.',
    htmlBody: `Welcome to our Trade Program. Special wholesale pricing available.`,
  },
  {
    id: '10',
    key: 'b2b_outreach_classic',
    name: 'B2B Outreach (Classic)',
    category: 'Trade & B2B',
    order: 2,
    subject: 'Premium brass hardware for your business',
    description: 'Professional B2B outreach template.',
    htmlBody: `Discover our premium brass hardware collection.`,
  },
  {
    id: '11',
    key: 'b2b_lookbook',
    name: 'B2B Lookbook',
    category: 'Trade & B2B',
    order: 3,
    subject: 'KURSTO Lookbook - Exclusive Collections',
    description: 'Visual catalog with product showcase.',
    htmlBody: `Explore our latest brass hardware collections.`,
  },
]
