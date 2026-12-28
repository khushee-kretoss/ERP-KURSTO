interface Product {
  id: number
  name: string
  profit: number
  margin: number
}

interface TopProductsProps {
  products: Product[]
}

export default function TopProducts({ products }: TopProductsProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-kursto-text mb-4">Top 5 Products by Profit</h3>
      <div className="space-y-3">
        {products.map((product) => (
          <div key={product.id} className="border-b border-gray-200 pb-3 last:border-b-0">
            <div className="flex justify-between items-start mb-1">
              <span className="text-sm font-medium text-kursto-text line-clamp-1">{product.name}</span>
              <span className="text-sm font-bold text-profit">${product.profit}</span>
            </div>
            <div className="text-xs text-gray-500">{product.margin}% margin</div>
          </div>
        ))}
      </div>
    </div>
  )
}
