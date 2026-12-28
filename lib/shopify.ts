interface ShopifyConfig {
  shop: string
  accessToken: string
}

export async function fetchShopifyData(config: ShopifyConfig, query: string) {
  try {
    const response = await fetch(
      `https://${config.shop}/admin/api/2024-01/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': config.accessToken,
        },
        body: JSON.stringify({ query }),
      }
    )

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Shopify fetch error:', error)
    throw error
  }
}

export const getOrdersQuery = `
  query {
    orders(first: 50) {
      edges {
        node {
          id
          name
          createdAt
          totalPriceSet {
            shopMoney {
              amount
            }
          }
          customer {
            firstName
            lastName
            email
          }
          lineItems(first: 10) {
            edges {
              node {
                title
                quantity
              }
            }
          }
        }
      }
    }
  }
`

export const getProductsQuery = `
  query {
    products(first: 50) {
      edges {
        node {
          id
          title
          handle
          variants(first: 1) {
            edges {
              node {
                price
              }
            }
          }
        }
      }
    }
  }
`

export const getSalesQuery = `
  query {
    orders(first: 100) {
      edges {
        node {
          id
          createdAt
          totalPriceSet {
            shopMoney {
              amount
            }
          }
        }
      }
    }
  }
`
