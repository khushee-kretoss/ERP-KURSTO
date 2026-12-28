interface StockItem {
  id: number
  name: string
  stock: number
  threshold: number
}

interface LowStockProps {
  products: StockItem[]
}

export default function LowStock({ products }: LowStockProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-kursto-text mb-4">Low Stock Alert</h3>
      <div className="space-y-3">
        {products.map((product) => {
          const percent = (product.stock / product.threshold) * 100
          return (
            <div key={product.id} className="border-b border-gray-200 pb-3 last:border-b-0">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-medium text-kursto-text line-clamp-1">{product.name}</span>
                <span className="text-sm font-bold text-loss">{product.stock} left</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-loss rounded-full h-2 transition-all"
                  style={{ width: `${Math.min(percent, 100)}%` }}
                />
              </div>
              <div className="text-xs text-gray-500 mt-1">Threshold: {product.threshold}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
