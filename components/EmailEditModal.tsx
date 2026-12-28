'use client'

import { useState } from 'react'
import { X, Save } from 'lucide-react'
import { EmailTemplate } from '@/lib/emailTemplates'

interface EmailEditModalProps {
  template: EmailTemplate
  onClose: () => void
}

export default function EmailEditModal({ template, onClose }: EmailEditModalProps) {
  const [subject, setSubject] = useState(template.subject)
  const [htmlBody, setHtmlBody] = useState(template.htmlBody)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // In a real app, this would save to the database
      // await updateEmailTemplate(template.id, { subject, htmlBody })
      alert('Email template saved!')
      onClose()
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-kursto-text">Edit {template.name}</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Subject */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">
              Subject Line
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown"
            />
            <p className="text-xs text-gray-500 mt-1">
              Tip: Use variables like [First Name], [Order #], [Tracking #]
            </p>
          </div>

          {/* HTML Editor */}
          <div>
            <label className="block text-sm font-semibold text-kursto-text mb-2">
              Email HTML
            </label>
            <textarea
              value={htmlBody}
              onChange={(e) => setHtmlBody(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kursto-brown font-mono text-xs"
              rows={20}
            />
            <p className="text-xs text-gray-500 mt-1">
              Edit the HTML directly. Keep KURSTO brand colors and fonts.
            </p>
          </div>

          {/* Preview */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-semibold text-kursto-text mb-3">Preview</h3>
            <div
              className="border border-gray-200 rounded bg-gray-50 max-h-96 overflow-y-auto"
              style={{
                maxWidth: '600px',
              }}
            >
              <iframe
                srcDoc={htmlBody}
                className="w-full border-0"
                style={{ height: '400px' }}
                title="Email Preview"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end border-t border-gray-200 pt-6">
            <button onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
