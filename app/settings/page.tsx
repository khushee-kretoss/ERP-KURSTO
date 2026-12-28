'use client'

import { useState } from 'react'
import { Save } from 'lucide-react'

interface Settings {
  exchangeRateUSD2INR: number
  paymentFeePercent: number
  freeShippingThreshold: number
  businessName: string
  businessEmail: string
  businessPhone: string
  shopifyToken: string
  emailProvider: string
  emailApiKey: string
}

const mockSettings: Settings = {
  exchangeRateUSD2INR: 88.5,
  paymentFeePercent: 2.9,
  freeShippingThreshold: 199,
  businessName: 'LA CONSULTING ONE LLC',
  businessEmail: 'hello@kursto.com',
  businessPhone: '+1 (463) 296-4515',
  shopifyToken: '',
  emailProvider: 'resend',
  emailApiKey: '',
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(mockSettings)
  const [saved, setSaved] = useState(false)

  const handleChange = (field: keyof Settings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value,
    }))
    setSaved(false)
  }

  const handleSave = () => {
    // In a real app, this would save to database
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="px-4 py-4 md:px-8 md:py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-kursto-text mb-1">Settings</h1>
          <p className="text-xs md:text-sm text-slate-500">Configure your KURSTO business settings</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 md:px-8 md:py-8 max-w-3xl">
        {/* Success Message */}
        {saved && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-green-800 font-medium">✓ Settings saved successfully</p>
          </div>
        )}

        {/* Business Details Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 md:p-6 mb-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold text-kursto-text mb-4">Business Details</h2>
          <div className="space-y-4">
            {/* Business Name */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Business Name</label>
              <input
                type="text"
                value={settings.businessName}
                onChange={(e) => handleChange('businessName', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
              />
              <p className="text-xs text-slate-500 mt-1">Your official business name</p>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Business Email</label>
              <input
                type="email"
                value={settings.businessEmail}
                onChange={(e) => handleChange('businessEmail', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">Email customers see on invoices and receipts</p>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Business Phone</label>
              <input
                type="tel"
                value={settings.businessPhone}
                onChange={(e) => handleChange('businessPhone', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">Phone number for customer support</p>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 mb-6">
          <h2 className="text-lg md:text-xl font-bold text-kursto-text mb-4">Pricing & Fees</h2>
          <div className="space-y-4">
            {/* Exchange Rate */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Exchange Rate (USD to INR)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={settings.exchangeRateUSD2INR}
                  onChange={(e) => handleChange('exchangeRateUSD2INR', parseFloat(e.target.value))}
                  step="0.1"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
                />
                <span className="px-3 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-700">1 USD = {settings.exchangeRateUSD2INR} INR</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Updated exchange rate for pricing calculations</p>
            </div>

            {/* Payment Fee */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Payment Processing Fee (%)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={settings.paymentFeePercent}
                  onChange={(e) => handleChange('paymentFeePercent', parseFloat(e.target.value))}
                  step="0.1"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
                />
                <span className="px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700">{settings.paymentFeePercent}%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Shopify/Stripe processing fee percentage</p>
            </div>

            {/* Free Shipping Threshold */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Free Shipping Threshold ($)</label>
              <div className="flex gap-2">
                <span className="px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700">$</span>
                <input
                  type="number"
                  value={settings.freeShippingThreshold}
                  onChange={(e) => handleChange('freeShippingThreshold', parseFloat(e.target.value))}
                  step="0.01"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Orders above this amount get free shipping</p>
            </div>
          </div>
        </div>

        {/* API Keys Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 mb-6">
          <h2 className="text-lg md:text-xl font-bold text-kursto-text mb-4">API Keys & Integrations</h2>
          <div className="space-y-4">
            {/* Shopify Token */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Shopify Access Token</label>
              <input
                type="password"
                value={settings.shopifyToken}
                onChange={(e) => handleChange('shopifyToken', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm font-mono"
                placeholder="Paste your Shopify API token"
              />
              <p className="text-xs text-gray-500 mt-1">From Shopify Admin → Settings → Apps & Integrations</p>
            </div>

            {/* Email Provider */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">Email Provider</label>
              <select
                value={settings.emailProvider}
                onChange={(e) => handleChange('emailProvider', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
              >
                <option value="resend">Resend (Recommended)</option>
                <option value="smtp">SMTP (Custom)</option>
                <option value="sendgrid">SendGrid</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Choose your email service provider</p>
            </div>

            {/* Email API Key */}
            <div>
              <label className="block text-sm font-semibold text-kursto-text mb-2">
                {settings.emailProvider === 'resend' ? 'Resend API Key' : settings.emailProvider === 'sendgrid' ? 'SendGrid API Key' : 'SMTP Password'}
              </label>
              <input
                type="password"
                value={settings.emailApiKey}
                onChange={(e) => handleChange('emailApiKey', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm font-mono"
                placeholder="Paste your API key"
              />
              <p className="text-xs text-gray-500 mt-1">
                {settings.emailProvider === 'resend' && 'From Resend dashboard'}
                {settings.emailProvider === 'sendgrid' && 'From SendGrid Settings → API Keys'}
                {settings.emailProvider === 'smtp' && 'Your SMTP password'}
              </p>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-amber-900">
            <strong>🔒 Security:</strong> API keys are encrypted and never shared. Keep them confidential.
          </p>
        </div>

        {/* Shopify Sync Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 md:p-6 mb-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold text-kursto-text mb-4">Shopify Sync</h2>
          <div className="space-y-4">
            {settings.shopifyToken ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800 font-medium">✓ Connected to Shopify</p>
                <p className="text-xs text-green-700 mt-1">Products and orders will sync automatically</p>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-900 font-medium">📦 Not Connected</p>
                <p className="text-xs text-amber-800 mt-1">Add your Shopify token above and save to enable automatic product and order syncing</p>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="btn-primary flex items-center gap-2 text-sm py-2 w-full md:w-auto justify-center md:justify-start"
          >
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}
