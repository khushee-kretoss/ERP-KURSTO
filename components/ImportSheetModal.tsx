'use client'

import { useState } from 'react'
import { X, AlertCircle, CheckCircle } from 'lucide-react'

interface Product {
  name: string
  finish: string
  size: string
  buyPriceINR: number
  extraCostUSD: number
  b2bPriceUSD: number
  gstPercent: number
  sellingPriceUSD: number
  compareAtPrice: number
}

interface ImportSheetModalProps {
  onClose: () => void
  onImport: (products: Omit<Product, 'id'>[]) => void
}

export default function ImportSheetModal({ onClose, onImport }: ImportSheetModalProps) {
  const [sheetUrl, setSheetUrl] = useState('')
  const [pastedData, setPastedData] = useState('')
  const [importMode, setImportMode] = useState<'url' | 'paste'>('url')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState<Product[]>([])

  const extractSheetId = (url: string) => {
    const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)
    return match ? match[1] : null
  }

  const csvToProducts = (csvText: string): Product[] => {
    // Detect delimiter (tab or comma)
    const hasTab = csvText.includes('\t')
    const delimiter = hasTab ? '\t' : ','

    const lines = csvText.trim().split('\n')
    if (lines.length < 2) throw new Error('Data must have headers and at least one row')

    const headers = lines[0].split(delimiter).map((h) => h.trim().toLowerCase())
    const products: Product[] = []

    // Find column indices - more flexible matching
    const getColIndex = (names: string[]) => {
      const idx = headers.findIndex((h) => names.some((n) => h.includes(n)))
      return idx >= 0 ? idx : null
    }

    // Check if first column is S.No. and skip it
    const hasSerialNumber = headers[0].toLowerCase().includes('s.no') || headers[0] === '1'
    const startCol = hasSerialNumber ? 1 : 0

    const nameIdx = (getColIndex(['product name', 'product', 'name']) ?? 0) - startCol
    const sizeIdx = (getColIndex(['size', 'dimension', 'length']) ?? 1) - startCol
    const buyPriceIdx = getColIndex(['b2b price (inr)', 'b2b price', 'buy price', 'cost inr', 'buyinr']) !== null ? (getColIndex(['b2b price (inr)', 'b2b price', 'buy price', 'cost inr', 'buyinr'])! - startCol) : null
    const b2bUsdIdx = getColIndex(['b2b + 18% gst ($)', 'b2b gst ($)', 'b2b usd', 'wholesale', 'b2b +']) !== null ? (getColIndex(['b2b + 18% gst ($)', 'b2b gst ($)', 'b2b usd', 'wholesale', 'b2b +'])! - startCol) : null
    const sellingIdx = (getColIndex(['kursto selling price', 'selling price', 'price ($)', 'retail price', 'sell price']) ?? headers.length - 1) - startCol

    if (nameIdx < 0 || sellingIdx < 0) {
      throw new Error('Required columns: Product Name and Selling Price. Optional: B2B Price (INR), Size')
    }

    for (let i = 1; i < lines.length; i++) {
      const cells = lines[i].split(delimiter).map((c) => c.trim())

      // Skip S.No. column if present
      const dataCells = hasSerialNumber ? cells.slice(1) : cells

      // Skip empty rows
      if (!dataCells[0] || dataCells[nameIdx] === '') continue

      // Parse values, handling commas in numbers
      const cleanNumber = (val: string) => {
        if (!val) return 0
        return parseFloat(val.replace(/,/g, '').replace('$', '').trim()) || 0
      }

      const buyPriceINR = buyPriceIdx !== null ? cleanNumber(dataCells[buyPriceIdx]) : 0
      const sellingPriceUSD = cleanNumber(dataCells[sellingIdx])

      if (buyPriceINR === 0 || sellingPriceUSD === 0) continue

      // Calculate B2B price in USD
      // If we have B2B+GST price, divide by 1.18 to remove GST
      let b2bPriceUSD = sellingPriceUSD * 0.65 // Default: 65% of selling
      if (b2bUsdIdx !== null) {
        const b2bWithGst = cleanNumber(dataCells[b2bUsdIdx])
        b2bPriceUSD = Math.round((b2bWithGst / 1.18) * 100) / 100
      }

      const compareAtPrice = sellingPriceUSD * 2

      const product: Product = {
        name: dataCells[nameIdx].trim(),
        finish: 'Polished',
        size: sizeIdx >= 0 ? dataCells[sizeIdx].trim() : '',
        buyPriceINR,
        extraCostUSD: 0,
        b2bPriceUSD,
        gstPercent: 18,
        sellingPriceUSD,
        compareAtPrice,
      }

      products.push(product)
    }

    return products
  }

  const handleImportFromUrl = async () => {
    try {
      setError('')
      setLoading(true)

      const sheetId = extractSheetId(sheetUrl)
      if (!sheetId) throw new Error('Invalid Google Sheets URL. Use the shareable link.')

      // Convert sheet to CSV export URL
      const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`

      const response = await fetch(csvUrl)
      if (!response.ok) throw new Error('Could not access sheet. Make sure it\'s publicly shared.')

      const csvText = await response.text()
      const products = csvToProducts(csvText)

      if (products.length === 0) throw new Error('No valid products found in sheet')

      setPreview(products)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error importing sheet')
    } finally {
      setLoading(false)
    }
  }

  const handleImportFromPaste = () => {
    try {
      setError('')
      const products = csvToProducts(pastedData)
      if (products.length === 0) throw new Error('No valid products found')
      setPreview(products)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error parsing data')
    }
  }

  const handleConfirmImport = () => {
    if (preview.length > 0) {
      onImport(preview)
    }
  }

  if (preview.length > 0) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full shadow-xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
            <h2 className="text-xl font-bold text-kursto-text">Review & Import {preview.length} Products</h2>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Preview Table */}
          <div className="p-6">
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="table-th">Product</th>
                    <th className="table-th">Finish</th>
                    <th className="table-th">Buy (INR)</th>
                    <th className="table-th">Extra ($)</th>
                    <th className="table-th">B2B ($)</th>
                    <th className="table-th">GST %</th>
                    <th className="table-th">Sell ($)</th>
                    <th className="table-th">Compare ($)</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((product, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="table-td font-medium">{product.name}</td>
                      <td className="table-td">{product.finish}</td>
                      <td className="table-td text-right">₹{product.buyPriceINR}</td>
                      <td className="table-td text-right">${product.extraCostUSD}</td>
                      <td className="table-td text-right font-semibold text-kursto-brown">${product.b2bPriceUSD}</td>
                      <td className="table-td text-right">{product.gstPercent}%</td>
                      <td className="table-td text-right font-semibold text-kursto-text">${product.sellingPriceUSD}</td>
                      <td className="table-td text-right">${product.compareAtPrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Stats */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-800">{preview.length} products ready to import</span>
              </div>
              <p className="text-sm text-green-700">
                All pricing fields have been auto-calculated. B2B prices are 65% of selling price. Compare-at prices are 2x selling price.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button onClick={onClose} className="btn-secondary flex-1">
                Cancel
              </button>
              <button onClick={handleConfirmImport} className="btn-primary flex-1">
                Import All Products
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-kursto-text">Import Products from Sheet</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Mode Tabs */}
          <div className="flex gap-2 border-b border-gray-200">
            <button
              onClick={() => setImportMode('url')}
              className={`px-4 py-2 font-semibold transition-colors ${
                importMode === 'url'
                  ? 'text-kursto-brown border-b-2 border-kursto-brown'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Google Sheet
            </button>
            <button
              onClick={() => setImportMode('paste')}
              className={`px-4 py-2 font-semibold transition-colors ${
                importMode === 'paste'
                  ? 'text-kursto-brown border-b-2 border-kursto-brown'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Paste CSV
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Google Sheet Mode */}
          {importMode === 'url' && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-kursto-text mb-2">
                  Google Sheet URL
                </label>
                <input
                  type="url"
                  value={sheetUrl}
                  onChange={(e) => setSheetUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm"
                />
              </div>
              <div className="bg-kursto-cream border border-kursto-gold/50 rounded p-3 text-xs text-kursto-text">
                <p className="font-semibold mb-1">Sheet Requirements:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Column headers in first row (English names)</li>
                  <li>Required: Product Name, Buy Price (INR), Selling Price (USD)</li>
                  <li>Sheet must be <strong>publicly shared</strong></li>
                </ul>
              </div>
            </div>
          )}

          {/* Paste CSV Mode */}
          {importMode === 'paste' && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-kursto-text mb-2">
                  Paste CSV Data
                </label>
                <textarea
                  value={pastedData}
                  onChange={(e) => setPastedData(e.target.value)}
                  placeholder="Product Name	Size	B2B Price (INR)	B2B + 18% GST ($)	Kursto Selling Price ($)
Brass Knob	1.25	185	$2.00	$12.00
Door Pull	3.75	320	$3.46	$15.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown text-sm font-mono h-32"
                />
              </div>
              <div className="bg-kursto-cream border border-kursto-gold/50 rounded p-3 text-xs text-kursto-text">
                <p className="font-semibold mb-1">Format:</p>
                <p className="text-gray-700">Tab or comma-separated. First row = headers. Copy directly from Google Sheets or Excel.</p>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">
            <button onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button
              onClick={importMode === 'url' ? handleImportFromUrl : handleImportFromPaste}
              disabled={importMode === 'url' ? !sheetUrl : !pastedData}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
