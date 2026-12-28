'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  Package,
  ShoppingCart,
  DollarSign,
  Mail,
  Settings,
  LogOut,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Orders', href: '/orders', icon: ShoppingCart },
  { name: 'Expenses', href: '/expenses', icon: DollarSign },
  { name: 'Emails', href: '/emails', icon: Mail },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-full bg-white text-kursto-text flex flex-col h-screen shadow-lg border-r border-slate-200">
      {/* Logo */}
      <div className="p-6 border-b border-slate-200">
        <div className="font-racing text-3xl bg-gradient-to-r from-kursto-primary to-kursto-accent bg-clip-text text-transparent">KURSTO</div>
        <p className="text-xs text-slate-500 mt-1">Dashboard</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-kursto-primary text-white font-semibold shadow-md'
                  : 'text-slate-600 hover:text-kursto-primary hover:bg-slate-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 space-y-3">
        <button
          onClick={() => {
            localStorage.removeItem('auth_token')
            window.location.href = '/'
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-all font-medium text-sm"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
        <p className="text-xs text-slate-500 text-center">KURSTO v0.1</p>
      </div>
    </div>
  )
}
