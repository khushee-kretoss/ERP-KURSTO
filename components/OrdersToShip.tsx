interface Order {
  id: number
  orderNum: string
  customer: string
  items: number
  amount: number
}

interface OrdersToShipProps {
  orders: Order[]
}

export default function OrdersToShip({ orders }: OrdersToShipProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-kursto-text mb-4">Orders to Ship</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="table-th">Order</th>
              <th className="table-th">Customer</th>
              <th className="table-th">Items</th>
              <th className="table-th text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="table-td font-medium text-kursto-brown">{order.orderNum}</td>
                <td className="table-td">{order.customer}</td>
                <td className="table-td">{order.items}</td>
                <td className="table-td text-right font-semibold">${order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
