interface StatCardProps {
  label: string
  value: string | number
  subtext: string
  color?: 'default' | 'green' | 'red'
}

export default function StatCard({ label, value, subtext, color = 'default' }: StatCardProps) {
  const bgColor = {
    default: 'bg-white',
    green: 'bg-green-50',
    red: 'bg-red-50',
  }[color]

  const borderColor = {
    default: 'border-gray-200',
    green: 'border-green-200',
    red: 'border-red-200',
  }[color]

  const textColor = {
    default: 'text-kursto-text',
    green: 'text-profit',
    red: 'text-loss',
  }[color]

  return (
    <div className={`stat-card ${bgColor} border ${borderColor}`}>
      <div className="stat-label">{label}</div>
      <div className={`stat-value ${textColor}`}>{value}</div>
      <div className="stat-subtext">{subtext}</div>
    </div>
  )
}
