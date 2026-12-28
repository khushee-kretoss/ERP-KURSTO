'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  Package,
  ShoppingCart,
  DollarSign,
  Mail,
  Settings,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Orders', href: '/orders', icon: ShoppingCart },
  { name: 'Expenses', href: '/expenses', icon: DollarSign },
  { name: 'Emails', href: '/emails', icon: Mail },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="bg-kursto-bg-secondary text-kursto-text px-4 py-3 flex justify-between items-center border-b border-kursto-bg-tertiary">
        <div className="font-racing text-2xl bg-gradient-to-r from-kursto-primary to-kursto-accent bg-clip-text text-transparent">KURSTO</div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-kursto-bg-tertiary rounded transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="bg-kursto-bg-secondary text-kursto-text absolute top-16 left-0 right-0 z-40 shadow-lg max-h-[calc(100vh-64px)] overflow-y-auto border-b border-kursto-bg-tertiary">
          <nav className="flex flex-col p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-kursto-primary text-white font-semibold shadow-lg'
                      : 'text-slate-400 hover:text-kursto-text hover:bg-kursto-bg-tertiary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </>
  )
}
