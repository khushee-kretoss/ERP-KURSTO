'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { Plus, Upload, Edit2, Trash2, ChevronDown, ChevronRight } from 'lucide-react'
import AddProductModal from '@/components/AddProductModal'
import ImportSheetModal from '@/components/ImportSheetModal'
import ProductDetailSidebar from '@/components/ProductDetailSidebar'

const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23e5e7eb%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2214%22 fill=%22%239ca3af%22 text-anchor=%22middle%22 dy=%22.3em%22%3ENo Image%3C/text%3E%3C/svg%3E'
const KURSTO_BASE_URL = 'https://kursto.com/products'

function generateImageUrl(productName: string, source: string): string {
  const slug = productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  if (source === 'Club') {
    return `https://cdn.shopify.com/s/files/1/0564/1341/4262/products/${slug}.jpg`
  }
  return `https://cdn.shopify.com/s/files/1/0564/1341/4262/products/${slug}.jpg`
}

const mockProducts = [
  { id: '1', name: 'Aris Linear Knurled Cabinet Handle', finish: 'Polished', size: '96136', source: 'Infinity', buyPriceINR: 381, extraCostUSD: 0, b2bPriceUSD: 4.86, gstPercent: 18, sellingPriceUSD: 12.86, compareAtPrice: 25.72, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/aris-linear-knurled-cabinet-handle-96mm` },
  { id: '2', name: 'Aris Linear Knurled Cabinet Handle', finish: 'Polished', size: '128168', source: 'Infinity', buyPriceINR: 432, extraCostUSD: 0, b2bPriceUSD: 5.52, gstPercent: 18, sellingPriceUSD: 13.52, compareAtPrice: 27.04 },
  { id: '3', name: 'Aris Linear Knurled Cabinet Handle', finish: 'Polished', size: '160200', source: 'Infinity', buyPriceINR: 504, extraCostUSD: 0, b2bPriceUSD: 6.43, gstPercent: 18, sellingPriceUSD: 14.43, compareAtPrice: 28.86 },
  { id: '4', name: 'Aris Linear Knurled Cabinet Handle', finish: 'Polished', size: '224264', source: 'Infinity', buyPriceINR: 624, extraCostUSD: 0, b2bPriceUSD: 7.97, gstPercent: 18, sellingPriceUSD: 15.97, compareAtPrice: 31.94 },
  { id: '5', name: 'Aris Linear Knurled Cabinet Handle', finish: 'Polished', size: '320360', source: 'Infinity', buyPriceINR: 810, extraCostUSD: 0, b2bPriceUSD: 10.34, gstPercent: 18, sellingPriceUSD: 18.34, compareAtPrice: 36.68 },
  { id: '6', name: 'Canyon Knurled Cabinet Handle', finish: 'Polished', size: '96130', source: 'Infinity', buyPriceINR: 420, extraCostUSD: 0, b2bPriceUSD: 5.36, gstPercent: 18, sellingPriceUSD: 13.36, compareAtPrice: 26.72 },
  { id: '7', name: 'Canyon Knurled Cabinet Handle', finish: 'Polished', size: '128162', source: 'Infinity', buyPriceINR: 495, extraCostUSD: 0, b2bPriceUSD: 6.32, gstPercent: 18, sellingPriceUSD: 14.32, compareAtPrice: 28.64 },
  { id: '8', name: 'Canyon Knurled Cabinet Handle', finish: 'Polished', size: '160194', source: 'Infinity', buyPriceINR: 609, extraCostUSD: 0, b2bPriceUSD: 7.78, gstPercent: 18, sellingPriceUSD: 15.78, compareAtPrice: 31.56 },
  { id: '9', name: 'Canyon Knurled Cabinet Handle', finish: 'Polished', size: '228262', source: 'Infinity', buyPriceINR: 780, extraCostUSD: 0, b2bPriceUSD: 9.96, gstPercent: 18, sellingPriceUSD: 17.96, compareAtPrice: 35.92 },
  { id: '10', name: 'Canyon Knurled Cabinet Handle', finish: 'Polished', size: '330364', source: 'Infinity', buyPriceINR: 1050, extraCostUSD: 0, b2bPriceUSD: 13.41, gstPercent: 18, sellingPriceUSD: 21.41, compareAtPrice: 42.82 },
  { id: '11', name: 'Azure Knurled Cabinet Handle', finish: 'Polished', size: '128160', source: 'Infinity', buyPriceINR: 573, extraCostUSD: 0, b2bPriceUSD: 7.32, gstPercent: 18, sellingPriceUSD: 15.32, compareAtPrice: 30.64 },
  { id: '12', name: 'Azure Knurled Cabinet Handle', finish: 'Polished', size: '160200', source: 'Infinity', buyPriceINR: 648, extraCostUSD: 0, b2bPriceUSD: 8.27, gstPercent: 18, sellingPriceUSD: 16.27, compareAtPrice: 32.54 },
  { id: '13', name: 'Azure Knurled Cabinet Handle', finish: 'Polished', size: '224260', source: 'Infinity', buyPriceINR: 870, extraCostUSD: 0, b2bPriceUSD: 11.11, gstPercent: 18, sellingPriceUSD: 19.11, compareAtPrice: 38.22 },
  { id: '14', name: 'Azure Knurled Cabinet Handle', finish: 'Polished', size: '320360', source: 'Infinity', buyPriceINR: 1020, extraCostUSD: 0, b2bPriceUSD: 13.02, gstPercent: 18, sellingPriceUSD: 21.02, compareAtPrice: 42.04 },
  { id: '15', name: 'Azure Knurled Cabinet Handle', finish: 'Polished', size: '384450', source: 'Infinity', buyPriceINR: 1164, extraCostUSD: 0, b2bPriceUSD: 14.86, gstPercent: 18, sellingPriceUSD: 22.86, compareAtPrice: 45.72 },
  { id: '16', name: 'Ignite Linear Knurled Cabinet Handle', finish: 'Polished', size: '96136', source: 'Infinity', buyPriceINR: 495, extraCostUSD: 0, b2bPriceUSD: 6.32, gstPercent: 18, sellingPriceUSD: 14.32, compareAtPrice: 28.64 },
  { id: '17', name: 'Ignite Linear Knurled Cabinet Handle', finish: 'Polished', size: '128160', source: 'Infinity', buyPriceINR: 570, extraCostUSD: 0, b2bPriceUSD: 7.28, gstPercent: 18, sellingPriceUSD: 15.28, compareAtPrice: 30.56 },
  { id: '18', name: 'Ignite Linear Knurled Cabinet Handle', finish: 'Polished', size: '160200', source: 'Infinity', buyPriceINR: 720, extraCostUSD: 0, b2bPriceUSD: 9.19, gstPercent: 18, sellingPriceUSD: 17.19, compareAtPrice: 34.38 },
  { id: '19', name: 'Ignite Linear Knurled Cabinet Handle', finish: 'Polished', size: '224260', source: 'Infinity', buyPriceINR: 915, extraCostUSD: 0, b2bPriceUSD: 11.68, gstPercent: 18, sellingPriceUSD: 19.68, compareAtPrice: 39.36 },
  { id: '20', name: 'Ignite Linear Knurled Cabinet Handle', finish: 'Polished', size: '320360', source: 'Infinity', buyPriceINR: 1350, extraCostUSD: 0, b2bPriceUSD: 17.24, gstPercent: 18, sellingPriceUSD: 25.24, compareAtPrice: 50.48 },
  { id: '21', name: 'Aris Linear Knurled Brass Cabinet Handle With Backplate', finish: 'Polished', size: '146166', source: 'Infinity', buyPriceINR: 690, extraCostUSD: 0, b2bPriceUSD: 8.81, gstPercent: 18, sellingPriceUSD: 16.81, compareAtPrice: 33.62 },
  { id: '22', name: 'Aris Linear Knurled Brass Cabinet Handle With Backplate', finish: 'Polished', size: '178198', source: 'Infinity', buyPriceINR: 819, extraCostUSD: 0, b2bPriceUSD: 10.46, gstPercent: 18, sellingPriceUSD: 18.46, compareAtPrice: 36.92 },
  { id: '23', name: 'Aris Linear Knurled Brass Cabinet Handle With Backplate', finish: 'Polished', size: '210230', source: 'Infinity', buyPriceINR: 930, extraCostUSD: 0, b2bPriceUSD: 11.87, gstPercent: 18, sellingPriceUSD: 19.87, compareAtPrice: 39.74 },
  { id: '24', name: 'Aris Linear Knurled Brass Cabinet Handle With Backplate', finish: 'Polished', size: '274294', source: 'Infinity', buyPriceINR: 1170, extraCostUSD: 0, b2bPriceUSD: 14.94, gstPercent: 18, sellingPriceUSD: 22.94, compareAtPrice: 45.88 },
  { id: '25', name: 'Aris Linear Knurled Brass Cabinet Handle With Backplate', finish: 'Polished', size: '370390', source: 'Infinity', buyPriceINR: 1518, extraCostUSD: 0, b2bPriceUSD: 19.38, gstPercent: 18, sellingPriceUSD: 27.38, compareAtPrice: 54.76 },
  { id: '26', name: 'Alpha Half Round Brass Cabinet Pull', finish: 'Polished', size: '5076', source: 'Infinity', buyPriceINR: 369, extraCostUSD: 0, b2bPriceUSD: 4.71, gstPercent: 18, sellingPriceUSD: 12.71, compareAtPrice: 25.42 },
  { id: '27', name: 'Alpha Half Round Brass Cabinet Pull', finish: 'Polished', size: '76102', source: 'Infinity', buyPriceINR: 645, extraCostUSD: 0, b2bPriceUSD: 8.24, gstPercent: 18, sellingPriceUSD: 16.24, compareAtPrice: 32.48 },
  { id: '28', name: 'Alpha Half Round Brass Cabinet Pull', finish: 'Polished', size: '102152', source: 'Infinity', buyPriceINR: 1365, extraCostUSD: 0, b2bPriceUSD: 17.43, gstPercent: 18, sellingPriceUSD: 25.43, compareAtPrice: 50.86 },
  { id: '29', name: 'Alpha Half Round Brass Cabinet Pull', finish: 'Polished', size: '203229', source: 'Infinity', buyPriceINR: 4065, extraCostUSD: 0, b2bPriceUSD: 51.90, gstPercent: 18, sellingPriceUSD: 59.90, compareAtPrice: 119.80 },
  { id: '30', name: 'Corbel Solid Brass Architectural Cabinet Pull', finish: 'Polished', size: 'Small Pull - 160206', source: 'Infinity', buyPriceINR: 525, extraCostUSD: 0, b2bPriceUSD: 6.70, gstPercent: 18, sellingPriceUSD: 14.70, compareAtPrice: 29.40 },
  { id: '31', name: 'Corbel Solid Brass Architectural Cabinet Pull', finish: 'Polished', size: 'Medium Pull - 192238', source: 'Infinity', buyPriceINR: 588, extraCostUSD: 0, b2bPriceUSD: 7.51, gstPercent: 18, sellingPriceUSD: 15.51, compareAtPrice: 31.02 },
  { id: '32', name: 'Corbel Solid Brass Architectural Cabinet Pull', finish: 'Polished', size: 'Large Pull - 224270', source: 'Infinity', buyPriceINR: 657, extraCostUSD: 0, b2bPriceUSD: 8.39, gstPercent: 18, sellingPriceUSD: 16.39, compareAtPrice: 32.78 },
  { id: '33', name: 'Corbel Solid Brass Architectural Cabinet Pull', finish: 'Polished', size: 'X - Large Pull - 256302', source: 'Infinity', buyPriceINR: 714, extraCostUSD: 0, b2bPriceUSD: 9.12, gstPercent: 18, sellingPriceUSD: 17.12, compareAtPrice: 34.24 },
  { id: '34', name: 'Meridian Knurled Cabinet Handle', finish: 'Polished', size: '96128', source: 'Infinity', buyPriceINR: 510, extraCostUSD: 0, b2bPriceUSD: 6.51, gstPercent: 18, sellingPriceUSD: 14.51, compareAtPrice: 29.02 },
  { id: '35', name: 'Meridian Knurled Cabinet Handle', finish: 'Polished', size: '128160', source: 'Infinity', buyPriceINR: 624, extraCostUSD: 0, b2bPriceUSD: 7.97, gstPercent: 18, sellingPriceUSD: 15.97, compareAtPrice: 31.94 },
  { id: '36', name: 'Meridian Knurled Cabinet Handle', finish: 'Polished', size: '160192', source: 'Infinity', buyPriceINR: 735, extraCostUSD: 0, b2bPriceUSD: 9.38, gstPercent: 18, sellingPriceUSD: 17.38, compareAtPrice: 34.76 },
  { id: '37', name: 'Kronos Knurled Cabinet Handle', finish: 'Polished', size: '96118', source: 'Infinity', buyPriceINR: 564, extraCostUSD: 0, b2bPriceUSD: 7.20, gstPercent: 18, sellingPriceUSD: 15.20, compareAtPrice: 30.40 },
  { id: '38', name: 'Kronos Knurled Cabinet Handle', finish: 'Polished', size: '128150', source: 'Infinity', buyPriceINR: 654, extraCostUSD: 0, b2bPriceUSD: 8.35, gstPercent: 18, sellingPriceUSD: 16.35, compareAtPrice: 32.70 },
  { id: '39', name: 'Kronos Knurled Cabinet Handle', finish: 'Polished', size: '192214', source: 'Infinity', buyPriceINR: 885, extraCostUSD: 0, b2bPriceUSD: 11.30, gstPercent: 18, sellingPriceUSD: 19.30, compareAtPrice: 38.60 },
  { id: '40', name: 'Ripple Knurled Cabinet Handle', finish: 'Polished', size: '96103', source: 'Infinity', buyPriceINR: 369, extraCostUSD: 0, b2bPriceUSD: 4.71, gstPercent: 18, sellingPriceUSD: 12.71, compareAtPrice: 25.42 },
  { id: '41', name: 'Ripple Knurled Cabinet Handle', finish: 'Polished', size: '128136', source: 'Infinity', buyPriceINR: 456, extraCostUSD: 0, b2bPriceUSD: 5.82, gstPercent: 18, sellingPriceUSD: 13.82, compareAtPrice: 27.64 },
  { id: '42', name: 'Ripple Knurled Cabinet Handle', finish: 'Polished', size: '203212', source: 'Infinity', buyPriceINR: 660, extraCostUSD: 0, b2bPriceUSD: 8.43, gstPercent: 18, sellingPriceUSD: 16.43, compareAtPrice: 32.86 },
  { id: '43', name: 'Horizon Knurled Brass Cabinet Handle', finish: 'Polished', size: '128160', source: 'Infinity', buyPriceINR: 1110, extraCostUSD: 0, b2bPriceUSD: 14.17, gstPercent: 18, sellingPriceUSD: 22.17, compareAtPrice: 44.34 },
  { id: '44', name: 'Horizon Knurled Brass Cabinet Handle', finish: 'Polished', size: '160200', source: 'Infinity', buyPriceINR: 1260, extraCostUSD: 0, b2bPriceUSD: 16.09, gstPercent: 18, sellingPriceUSD: 24.09, compareAtPrice: 48.18 },
  { id: '45', name: 'Horizon Knurled Brass Cabinet Handle', finish: 'Polished', size: '224260', source: 'Infinity', buyPriceINR: 1710, extraCostUSD: 0, b2bPriceUSD: 21.83, gstPercent: 18, sellingPriceUSD: 29.83, compareAtPrice: 59.66 },
  { id: '46', name: 'Horizon Knurled Brass Cabinet Handle', finish: 'Polished', size: '320360', source: 'Infinity', buyPriceINR: 2310, extraCostUSD: 0, b2bPriceUSD: 29.49, gstPercent: 18, sellingPriceUSD: 37.49, compareAtPrice: 74.98 },
  { id: '47', name: 'Horizon Knurled Brass Cabinet Handle', finish: 'Polished', size: '632670', source: 'Infinity', buyPriceINR: 3300, extraCostUSD: 0, b2bPriceUSD: 42.13, gstPercent: 18, sellingPriceUSD: 50.13, compareAtPrice: 100.26 },
  { id: '48', name: 'Canyon Knurled Cabinet T-Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 174, extraCostUSD: 0, b2bPriceUSD: 2.22, gstPercent: 18, sellingPriceUSD: 10.22, compareAtPrice: 20.44 },
  { id: '49', name: 'Azure Knurled Cabinet T-Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 231, extraCostUSD: 0, b2bPriceUSD: 2.95, gstPercent: 18, sellingPriceUSD: 10.95, compareAtPrice: 21.90 },
  { id: '50', name: 'Ignite Linear Knurled Cabinet T-Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 210, extraCostUSD: 0, b2bPriceUSD: 2.68, gstPercent: 18, sellingPriceUSD: 10.68, compareAtPrice: 21.36 },
  { id: '51', name: 'Aris Linear Knurled Cabinet T-Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 150, extraCostUSD: 0, b2bPriceUSD: 1.92, gstPercent: 18, sellingPriceUSD: 9.92, compareAtPrice: 19.84 },
  { id: '52', name: 'Meridian Knurled Cabinet T-Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 210, extraCostUSD: 0, b2bPriceUSD: 2.68, gstPercent: 18, sellingPriceUSD: 10.68, compareAtPrice: 21.36 },
  { id: '53', name: 'Aris Linear Knurled Brass Cylinder Knob With Backplate', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 456, extraCostUSD: 0, b2bPriceUSD: 5.82, gstPercent: 18, sellingPriceUSD: 13.82, compareAtPrice: 27.64 },
  { id: '54', name: 'Aris Linear Knurled Brass Cabinet Knob With Backplate', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 474, extraCostUSD: 0, b2bPriceUSD: 6.05, gstPercent: 18, sellingPriceUSD: 14.05, compareAtPrice: 28.10 },
  { id: '55', name: 'Vale Knurled Brass Cabinet Knob With Backplate', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 474, extraCostUSD: 0, b2bPriceUSD: 6.05, gstPercent: 18, sellingPriceUSD: 14.05, compareAtPrice: 28.10 },
  { id: '56', name: 'Lumos Solid Brass Ball Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 225, extraCostUSD: 0, b2bPriceUSD: 2.87, gstPercent: 18, sellingPriceUSD: 10.87, compareAtPrice: 21.74 },
  { id: '57', name: 'Aris Linear Knurled Round Brass Cabinet Knob 35mm', finish: 'Polished', size: '35mm', source: 'Infinity', buyPriceINR: 462, extraCostUSD: 0, b2bPriceUSD: 5.90, gstPercent: 18, sellingPriceUSD: 13.90, compareAtPrice: 27.80 },
  { id: '58', name: 'Meridian Knurled Brass Cylinder Knob With Backplate', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 456, extraCostUSD: 0, b2bPriceUSD: 5.82, gstPercent: 18, sellingPriceUSD: 13.82, compareAtPrice: 27.64 },
  { id: '59', name: 'Flow Solid Brass Curve Cabinet T-Knob', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 315, extraCostUSD: 0, b2bPriceUSD: 4.02, gstPercent: 18, sellingPriceUSD: 12.02, compareAtPrice: 24.04 },
  { id: '60', name: 'Bloom Edge Lip Pull Handle', finish: 'Polished', size: '2550', source: 'Infinity', buyPriceINR: 75, extraCostUSD: 0, b2bPriceUSD: 0.96, gstPercent: 18, sellingPriceUSD: 8.96, compareAtPrice: 17.92 },
  { id: '61', name: 'Bloom Edge Lip Pull Handle', finish: 'Polished', size: '76101', source: 'Infinity', buyPriceINR: 150, extraCostUSD: 0, b2bPriceUSD: 1.92, gstPercent: 18, sellingPriceUSD: 9.92, compareAtPrice: 19.84 },
  { id: '62', name: 'Bloom Edge Lip Pull Handle', finish: 'Polished', size: '127152', source: 'Infinity', buyPriceINR: 225, extraCostUSD: 0, b2bPriceUSD: 2.87, gstPercent: 18, sellingPriceUSD: 10.87, compareAtPrice: 21.74 },
  { id: '63', name: 'Bloom Edge Lip Pull Handle', finish: 'Polished', size: '177203', source: 'Infinity', buyPriceINR: 300, extraCostUSD: 0, b2bPriceUSD: 3.83, gstPercent: 18, sellingPriceUSD: 11.83, compareAtPrice: 23.66 },
  { id: '64', name: 'Flux Lip Pull Handle', finish: 'Polished', size: '2550', source: 'Infinity', buyPriceINR: 120, extraCostUSD: 0, b2bPriceUSD: 1.53, gstPercent: 18, sellingPriceUSD: 9.53, compareAtPrice: 19.06 },
  { id: '65', name: 'Flux Lip Pull Handle', finish: 'Polished', size: '5076', source: 'Infinity', buyPriceINR: 174, extraCostUSD: 0, b2bPriceUSD: 2.22, gstPercent: 18, sellingPriceUSD: 10.22, compareAtPrice: 20.44 },
  { id: '66', name: 'Flux Lip Pull Handle', finish: 'Polished', size: '76101', source: 'Infinity', buyPriceINR: 231, extraCostUSD: 0, b2bPriceUSD: 2.95, gstPercent: 18, sellingPriceUSD: 10.95, compareAtPrice: 21.90 },
  { id: '67', name: 'Flux Lip Pull Handle', finish: 'Polished', size: '101127', source: 'Infinity', buyPriceINR: 285, extraCostUSD: 0, b2bPriceUSD: 3.64, gstPercent: 18, sellingPriceUSD: 11.64, compareAtPrice: 23.28 },
  { id: '68', name: 'Flux Lip Pull Handle', finish: 'Polished', size: '127152', source: 'Infinity', buyPriceINR: 345, extraCostUSD: 0, b2bPriceUSD: 4.40, gstPercent: 18, sellingPriceUSD: 12.40, compareAtPrice: 24.80 },
  { id: '69', name: 'Flux Lip Pull Handle', finish: 'Polished', size: '152178', source: 'Infinity', buyPriceINR: 390, extraCostUSD: 0, b2bPriceUSD: 4.98, gstPercent: 18, sellingPriceUSD: 12.98, compareAtPrice: 25.96 },
  { id: '70', name: 'Cresta Brass Curve Cabinet Pull', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 162, extraCostUSD: 0, b2bPriceUSD: 2.07, gstPercent: 18, sellingPriceUSD: 10.07, compareAtPrice: 20.14 },
  { id: '71', name: 'Luma Linear Knurled Brass Toilet Paper Holder', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 735, extraCostUSD: 0, b2bPriceUSD: 9.38, gstPercent: 18, sellingPriceUSD: 17.38, compareAtPrice: 34.76 },
  { id: '72', name: 'Luma Linear Knurled Brass Towel Holder', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 855, extraCostUSD: 0, b2bPriceUSD: 10.92, gstPercent: 18, sellingPriceUSD: 18.92, compareAtPrice: 37.84 },
  { id: '73', name: 'Nova Knurled Brass Toilet Paper Holder', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 735, extraCostUSD: 0, b2bPriceUSD: 9.38, gstPercent: 18, sellingPriceUSD: 17.38, compareAtPrice: 34.76 },
  { id: '74', name: 'Nova Knurled Brass Towel Holder', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 855, extraCostUSD: 0, b2bPriceUSD: 10.92, gstPercent: 18, sellingPriceUSD: 18.92, compareAtPrice: 37.84 },
  { id: '75', name: 'Calen Brass Wall Hook', finish: 'Polished', size: 'Standard', source: 'Infinity', buyPriceINR: 345, extraCostUSD: 0, b2bPriceUSD: 4.40, gstPercent: 18, sellingPriceUSD: 12.40, compareAtPrice: 24.80 },
  // Club (Stainless Steel) Products
  { id: '76', name: 'Twist Faceted Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 286, extraCostUSD: 0, b2bPriceUSD: 3.55, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/twist-faceted-stainless-steel-premium-cabinet-pull-96mm` },
  { id: '77', name: 'Twist Faceted Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 493, extraCostUSD: 0, b2bPriceUSD: 6.12, gstPercent: 18, sellingPriceUSD: 9.99, compareAtPrice: 19.98 },
  { id: '78', name: 'Twist Faceted Stainless Steel Premium Cabinet Pull', finish: 'PVD Black', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 342, extraCostUSD: 0, b2bPriceUSD: 4.25, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98 },
  { id: '79', name: 'Ripple Scalloped Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 326, extraCostUSD: 0, b2bPriceUSD: 4.05, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98 },
  { id: '80', name: 'Ripple Scalloped Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 530, extraCostUSD: 0, b2bPriceUSD: 6.58, gstPercent: 18, sellingPriceUSD: 10.99, compareAtPrice: 21.98 },
  { id: '81', name: 'Disc Round-End Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 249, extraCostUSD: 0, b2bPriceUSD: 3.09, gstPercent: 18, sellingPriceUSD: 4.99, compareAtPrice: 9.98 },
  { id: '82', name: 'Disc Round-End Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 362, extraCostUSD: 0, b2bPriceUSD: 4.50, gstPercent: 18, sellingPriceUSD: 7.99, compareAtPrice: 15.98 },
  { id: '83', name: 'Vale Bevel-End Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 244, extraCostUSD: 0, b2bPriceUSD: 3.03, gstPercent: 18, sellingPriceUSD: 4.99, compareAtPrice: 9.98 },
  { id: '84', name: 'Vale Bevel-End Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 362, extraCostUSD: 0, b2bPriceUSD: 4.50, gstPercent: 18, sellingPriceUSD: 7.99, compareAtPrice: 15.98 },
  { id: '85', name: 'Arch Rounded Bow Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 270, extraCostUSD: 0, b2bPriceUSD: 3.35, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98 },
  { id: '86', name: 'Arch Rounded Bow Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 414, extraCostUSD: 0, b2bPriceUSD: 5.14, gstPercent: 18, sellingPriceUSD: 8.99, compareAtPrice: 17.98 },
  { id: '87', name: 'Brace Tab-Mount Bold Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 254, extraCostUSD: 0, b2bPriceUSD: 3.15, gstPercent: 18, sellingPriceUSD: 4.99, compareAtPrice: 9.98 },
  { id: '88', name: 'Brace Tab-Mount Bold Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 492, extraCostUSD: 0, b2bPriceUSD: 6.11, gstPercent: 18, sellingPriceUSD: 9.99, compareAtPrice: 19.98 },
  { id: '89', name: 'Strap Tab-Mount Offset Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 249, extraCostUSD: 0, b2bPriceUSD: 3.09, gstPercent: 18, sellingPriceUSD: 4.99, compareAtPrice: 9.98 },
  { id: '90', name: 'Strap Tab-Mount Offset Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 481, extraCostUSD: 0, b2bPriceUSD: 5.97, gstPercent: 18, sellingPriceUSD: 9.99, compareAtPrice: 19.98 },
  { id: '91', name: 'Ledge Flared Overhang Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 290, extraCostUSD: 0, b2bPriceUSD: 3.60, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98 },
  { id: '92', name: 'Ledge Flared Overhang Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 435, extraCostUSD: 0, b2bPriceUSD: 5.40, gstPercent: 18, sellingPriceUSD: 8.99, compareAtPrice: 17.98 },
  { id: '93', name: 'Swell Bowed Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 264, extraCostUSD: 0, b2bPriceUSD: 3.28, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98 },
  { id: '94', name: 'Swell Bowed Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 391, extraCostUSD: 0, b2bPriceUSD: 4.86, gstPercent: 18, sellingPriceUSD: 7.99, compareAtPrice: 15.98 },
  { id: '95', name: 'Halo Soft-Edge Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 192, extraCostUSD: 0, b2bPriceUSD: 2.38, gstPercent: 18, sellingPriceUSD: 3.99, compareAtPrice: 7.98 },
  { id: '96', name: 'Halo Soft-Edge Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 331, extraCostUSD: 0, b2bPriceUSD: 4.11, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/halo-soft-edge-stainless-steel` },
  { id: '97', name: 'Prism Beveled Square Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 336, extraCostUSD: 0, b2bPriceUSD: 4.17, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/prism-beveled-square-stainless-steel` },
  { id: '98', name: 'Flute Fluted Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 285, extraCostUSD: 0, b2bPriceUSD: 3.54, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/flute-fluted-stainless-steel` },
  { id: '99', name: 'Tier Stepped Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 291, extraCostUSD: 0, b2bPriceUSD: 3.61, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/tier-stepped-stainless-steel` },
  { id: '100', name: 'Totem Ribbed Two-Tone Stainless Steel Premium Cabinet Pull', finish: 'Black / PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 529, extraCostUSD: 0, b2bPriceUSD: 6.57, gstPercent: 18, sellingPriceUSD: 10.99, compareAtPrice: 21.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/totem-ribbed-two-tone-stainless-steel` },
  { id: '101', name: 'Crescent Half-Ring Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 755, extraCostUSD: 0, b2bPriceUSD: 9.38, gstPercent: 18, sellingPriceUSD: 15.99, compareAtPrice: 31.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/crescent-half-ring-stainless-steel` },
  { id: '102', name: 'Brook Round S-Curve Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 467, extraCostUSD: 0, b2bPriceUSD: 5.80, gstPercent: 18, sellingPriceUSD: 9.99, compareAtPrice: 19.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/brook-round-s-curve-stainless-steel` },
  { id: '103', name: 'Glide Flat S-Curve Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 455, extraCostUSD: 0, b2bPriceUSD: 5.65, gstPercent: 18, sellingPriceUSD: 9.99, compareAtPrice: 19.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/glide-flat-s-curve-stainless-steel` },
  { id: '104', name: 'Sway Square S-Curve Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 434, extraCostUSD: 0, b2bPriceUSD: 5.39, gstPercent: 18, sellingPriceUSD: 8.99, compareAtPrice: 17.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/sway-square-s-curve-stainless-steel` },
  { id: '105', name: 'Luxe Polished Offset Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 413, extraCostUSD: 0, b2bPriceUSD: 5.13, gstPercent: 18, sellingPriceUSD: 8.99, compareAtPrice: 17.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/luxe-polished-offset-stainless-steel` },
  { id: '106', name: 'Rondo Offset Rounded Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 341, extraCostUSD: 0, b2bPriceUSD: 4.24, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/rondo-offset-rounded-stainless-steel` },
  { id: '107', name: 'Edge Offset Stainless Steel Premium Cabinet Pull', finish: 'PVD Gold', size: '160 mm (6.3 in)', source: 'Club', buyPriceINR: 685, extraCostUSD: 0, b2bPriceUSD: 8.51, gstPercent: 18, sellingPriceUSD: 13.99, compareAtPrice: 27.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/edge-offset-stainless-steel` },
  { id: '108', name: 'Mono Wide Flat Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 321, extraCostUSD: 0, b2bPriceUSD: 3.99, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/mono-wide-flat-stainless-steel` },
  { id: '109', name: 'Curva Rounded D Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 340, extraCostUSD: 0, b2bPriceUSD: 4.22, gstPercent: 18, sellingPriceUSD: 6.99, compareAtPrice: 13.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/curva-rounded-d-stainless-steel` },
  { id: '110', name: 'Facet Tapered Stainless Steel Premium Cabinet Pull', finish: 'Silver', size: '96 mm (3.8 in)', source: 'Club', buyPriceINR: 306, extraCostUSD: 0, b2bPriceUSD: 3.80, gstPercent: 18, sellingPriceUSD: 5.99, compareAtPrice: 11.98, image: PLACEHOLDER_IMAGE, productUrl: `${KURSTO_BASE_URL}/facet-tapered-stainless-steel` },
]

const EXCHANGE_RATE = 88.5

interface Product {
  id: string
  name: string
  finish: string
  size: string
  source?: string
  buyPriceINR: number
  extraCostUSD: number
  b2bPriceUSD: number
  gstPercent: number
  sellingPriceUSD: number
  compareAtPrice: number
  image?: string
  productUrl?: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [showModal, setShowModal] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [filterSource, setFilterSource] = useState<string>('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout

        const response = await fetch('/api/products?page=1&limit=100', {
          signal: controller.signal,
        })
        clearTimeout(timeoutId)

        const data = await response.json()
        if (data.success && data.data && data.data.length > 0) {
          setProducts(data.data)
        }
      } catch (error) {
        console.error('Failed to fetch products:', error)
        // Keep mock data as fallback
      }
    }

    fetchProducts()
  }, [])

  const calculateBuyCostUSD = (buyPriceINR: number, extraCostUSD: number) => {
    return buyPriceINR / EXCHANGE_RATE + extraCostUSD
  }

  const calculateProfit = (buyCostUSD: number, sellingPriceUSD: number) => {
    return sellingPriceUSD - buyCostUSD
  }

  const calculateMargin = (profit: number, sellingPrice: number) => {
    if (sellingPrice === 0) return 0
    return ((profit / sellingPrice) * 100).toFixed(1)
  }

  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    const product: Product = {
      ...newProduct,
      id: Date.now().toString(),
    }
    setProducts([...products, product])
    setShowModal(false)
  }

  const handleImportProducts = (importedProducts: Omit<Product, 'id'>[]) => {
    const productsWithIds = importedProducts.map((p) => ({
      ...p,
      id: Date.now().toString() + Math.random(),
    }))
    setProducts([...products, ...productsWithIds])
    setShowImport(false)
  }

  const handleEditProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p))
    setEditingProduct(null)
  }

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId))
  }

  const sources = useMemo(() => {
    const sourceSet = new Set(products.map(p => p.source).filter((s): s is string => !!s))
    return ['All', ...Array.from(sourceSet)]
  }, [products])

  const filteredProducts = useMemo(() => {
    const filtered = filterSource === 'All'
      ? products
      : products.filter(p => p.source === filterSource)

    // Ensure all products have images and URLs
    return filtered.map(p => {
      const productSlug = p.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

      return {
        ...p,
        image: p.image || generateImageUrl(p.name, p.source || 'Other') || PLACEHOLDER_IMAGE,
        productUrl: p.productUrl || `${KURSTO_BASE_URL}/${productSlug}`
      }
    })
  }, [products, filterSource])

  // Group products by name for expandable rows
  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {}
    filteredProducts.forEach(p => {
      if (!groups[p.name]) groups[p.name] = []
      groups[p.name].push(p)
    })
    return groups
  }, [filteredProducts])

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-kursto-text mb-2">Products</h1>
          <p className="text-slate-500 text-sm">Manage your catalog, pricing, and inventory</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowImport(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Upload className="w-5 h-5" />
            Import from Sheet
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>
      </div>

      {/* Pricing Info */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-amber-900">
          <strong>Column Info:</strong> B2B Price (INR) is your cost from supplier. B2B + 18% GST shows the cost with tax applied. Profit is calculated as Kursto Selling Price minus cost in USD.
        </p>
      </div>

      {/* Source Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {sources.map((source) => (
          <button
            key={source}
            onClick={() => setFilterSource(source)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
              filterSource === source
                ? 'bg-kursto-primary text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {source} ({products.filter(p => source === 'All' ? true : p.source === source).length})
          </button>
        ))}
      </div>

      {/* Products Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="table-th text-center">S.No.</th>
                <th className="table-th text-center w-16">Image</th>
                <th className="table-th">Product Name</th>
                <th className="table-th">Size</th>
                <th className="table-th text-right">B2B Price (INR)</th>
                <th className="table-th text-right">B2B + 18% GST (INR)</th>
                <th className="table-th text-right">B2B + 18% GST ($)</th>
                <th className="table-th text-right">Kursto Selling Price ($)</th>
                <th className="table-th text-right">Profit ($)</th>
                <th className="table-th text-center">Margin %</th>
                <th className="table-th text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={11} className="table-td text-center text-slate-500 py-8">
                    No products found
                  </td>
                </tr>
              ) : (
                Object.entries(groupedProducts).map(([productName, variants], groupIndex) => {
                  const firstVariant = variants[0]
                  const isExpanded = expandedProduct === productName
                  const index = groupIndex

                  // Calculate price range for parent row
                  const priceRange = variants.length > 0
                    ? `$${Math.min(...variants.map(v => v.sellingPriceUSD)).toFixed(2)} - $${Math.max(...variants.map(v => v.sellingPriceUSD)).toFixed(2)}`
                    : '-'

                  // Calculate average margin
                  const avgMargin = variants.length > 0
                    ? Math.round(variants.reduce((sum, p) => {
                        const b2bGst = p.buyPriceINR * 1.18
                        const costUSD = b2bGst / EXCHANGE_RATE
                        const profit = p.sellingPriceUSD - costUSD
                        return sum + (profit / p.sellingPriceUSD * 100)
                      }, 0) / variants.length)
                    : 0

                  return (
                    <React.Fragment key={productName}>
                      {/* Main Product Row */}
                      <tr
                        onClick={() => setExpandedProduct(isExpanded ? null : productName)}
                        className={`border-b border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer ${
                          firstVariant.buyPriceINR * 1.18 / EXCHANGE_RATE > firstVariant.sellingPriceUSD ? 'bg-red-50' : ''
                        }`}
                      >
                        <td className="table-td text-center text-slate-600 font-medium">{index + 1}</td>
                        <td className="table-td text-center">
                          <img
                            src={firstVariant.image}
                            alt={firstVariant.name}
                            className="w-12 h-12 rounded object-cover mx-auto border border-slate-200"
                          />
                        </td>
                        <td className="table-td font-semibold text-kursto-text flex items-center gap-2 cursor-pointer">
                          {isExpanded ? <ChevronDown className="w-4 h-4 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 flex-shrink-0" />}
                          <span>{productName}</span>
                        </td>
                        <td className="table-td text-center text-xs bg-blue-50 text-blue-700 font-medium whitespace-nowrap">
                          {variants.length} {variants.length === 1 ? 'size' : 'sizes'}
                        </td>
                        <td className="table-td text-right text-slate-500">-</td>
                        <td className="table-td text-right text-slate-500">-</td>
                        <td className="table-td text-right text-slate-500">-</td>
                        <td className="table-td text-right font-semibold text-kursto-brown">{priceRange}</td>
                        <td className="table-td text-right text-slate-500">-</td>
                        <td className="table-td text-center font-semibold text-slate-700">{avgMargin}%</td>
                        <td className="table-td text-center">-</td>
                      </tr>

                      {/* Expanded Size Rows */}
                      {isExpanded && variants.map((product) => {
                        const b2bGstINR = Math.round(product.buyPriceINR * 1.18)
                        const b2bGstUSD = b2bGstINR / EXCHANGE_RATE
                        const profit = product.sellingPriceUSD - b2bGstUSD
                        const margin = Math.round((profit / product.sellingPriceUSD) * 100)
                        const isLoss = profit < 0

                        return (
                          <tr
                            key={product.id}
                            onClick={() => {
                              setSelectedProduct(product)
                              setIsSidebarOpen(true)
                            }}
                            className={`border-b border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer ${
                              isLoss ? 'bg-red-50' : ''
                            }`}
                          >
                            <td className="table-td text-center text-slate-600 font-medium"></td>
                            <td className="table-td text-center"></td>
                            <td className="table-td text-slate-600 pl-10">{product.name}</td>
                            <td className="table-td text-slate-600">{product.size}</td>
                            <td className="table-td text-right font-medium">₹{product.buyPriceINR}</td>
                            <td className="table-td text-right font-medium">₹{b2bGstINR}</td>
                            <td className="table-td text-right font-semibold text-kursto-brown">${b2bGstUSD.toFixed(2)}</td>
                            <td className="table-td text-right font-bold text-kursto-text">${product.sellingPriceUSD.toFixed(2)}</td>
                            <td className={`table-td text-right font-bold ${isLoss ? 'text-loss' : 'text-profit'}`}>
                              ${profit.toFixed(2)}
                            </td>
                            <td className={`table-td text-center font-semibold ${isLoss ? 'text-loss' : 'text-profit'}`}>
                              {margin}%
                            </td>
                            <td className="table-td text-center">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setEditingProduct(product)
                                  }}
                                  className="p-1 text-kursto-primary hover:bg-amber-50 rounded transition-colors"
                                  title="Edit product"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    if (confirm(`Delete ${product.name}?`)) {
                                      handleDeleteProduct(product.id)
                                    }
                                  }}
                                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                                  title="Delete product"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </React.Fragment>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Footer */}
      {useMemo(() => {
        const avgProfit = products.length > 0
          ? products.reduce((sum, p) => {
              const cost = p.buyPriceINR / EXCHANGE_RATE + p.extraCostUSD
              return sum + (p.sellingPriceUSD - cost)
            }, 0) / products.length
          : 0

        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="card">
              <div className="stat-label">Total SKUs</div>
              <div className="stat-value text-kursto-primary">{products.length}</div>
            </div>
            <div className="card">
              <div className="stat-label">Avg Profit per Item</div>
              <div className="stat-value text-profit">${avgProfit.toFixed(2)}</div>
            </div>
          </div>
        )
      }, [products])}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-kursto-text mb-4">Edit Product</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-kursto-text mb-2">Product Name</label>
                <input
                  type="text"
                  defaultValue={editingProduct.name}
                  onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-kursto-text mb-2">Size</label>
                <input
                  type="text"
                  defaultValue={editingProduct.size}
                  onChange={(e) => setEditingProduct({...editingProduct, size: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-kursto-text mb-2">B2B Price (INR)</label>
                <input
                  type="number"
                  defaultValue={editingProduct.buyPriceINR}
                  onChange={(e) => setEditingProduct({...editingProduct, buyPriceINR: parseFloat(e.target.value)})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-kursto-text mb-2">Selling Price (USD)</label>
                <input
                  type="number"
                  defaultValue={editingProduct.sellingPriceUSD}
                  onChange={(e) => setEditingProduct({...editingProduct, sellingPriceUSD: parseFloat(e.target.value)})}
                  step="0.01"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-primary text-sm"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => handleEditProduct(editingProduct)}
                  className="btn-primary flex-1"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showModal && (
        <AddProductModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddProduct}
        />
      )}

      {/* Import Sheet Modal */}
      {showImport && (
        <ImportSheetModal
          onClose={() => setShowImport(false)}
          onImport={handleImportProducts}
        />
      )}

      {/* Product Detail Sidebar */}
      <ProductDetailSidebar
        product={selectedProduct}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  )
}

