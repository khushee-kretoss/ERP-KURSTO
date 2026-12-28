'use client'

import { X, Copy, Send } from 'lucide-react'
import { EmailTemplate } from '@/lib/emailTemplates'

interface EmailPreviewModalProps {
  template: EmailTemplate
  onClose: () => void
}

export default function EmailPreviewModal({ template, onClose }: EmailPreviewModalProps) {
  const handleCopyHtml = () => {
    navigator.clipboard.writeText(template.htmlBody)
    alert('HTML copied to clipboard!')
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-kursto-text">{template.name}</h2>
            <p className="text-xs text-gray-500 mt-1">Subject: {template.subject}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preview Container */}
        <div className="p-6 bg-gray-50">
          {/* Email Preview */}
          <div
            className="mx-auto bg-white rounded shadow-lg overflow-hidden max-w-2xl"
            style={{
              maxWidth: '600px',
            }}
          >
            <iframe
              srcDoc={template.htmlBody}
              className="w-full border-0"
              style={{ height: '600px', minHeight: '400px' }}
              title="Email Preview"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-center mt-6">
            <button
              onClick={handleCopyHtml}
              className="btn-secondary flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              Copy HTML
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send Test Email
            </button>
            <button onClick={onClose} className="btn-secondary">
              Close
            </button>
          </div>
        </div>

        {/* HTML Source */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <details className="cursor-pointer">
            <summary className="text-sm font-semibold text-kursto-text hover:text-kursto-brown">
              View HTML Source
            </summary>
            <pre className="mt-3 p-3 bg-white border border-gray-200 rounded text-xs overflow-x-auto text-gray-700 max-h-48 overflow-y-auto">
              {template.htmlBody}
            </pre>
          </details>
        </div>
      </div>
    </div>
  )
}
