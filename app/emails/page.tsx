'use client'

import { useState } from 'react'
import { Eye, Edit2, Send } from 'lucide-react'
import { emailTemplates, EmailTemplate } from '@/lib/emailTemplates'
import EmailPreviewModal from '@/components/EmailPreviewModal'
import EmailEditModal from '@/components/EmailEditModal'

export default function EmailsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [showEdit, setShowEdit] = useState(false)

  // Group templates by category
  const categories = ['Order Journey', 'Marketing', 'Trade & B2B']

  const getTemplatesByCategory = (category: string) => {
    return emailTemplates
      .filter((t) => t.category === category)
      .sort((a, b) => a.order - b.order)
  }

  const handlePreview = (template: typeof emailTemplates[0]) => {
    setSelectedTemplate(template)
    setShowPreview(true)
  }

  const handleEdit = (template: typeof emailTemplates[0]) => {
    setSelectedTemplate(template)
    setShowEdit(true)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-kursto-text mb-2">Email Templates</h1>
        <p className="text-gray-500 text-sm">Manage your customer communication templates. All emails are styled with the KURSTO brand.</p>
      </div>

      {/* Timeline by Category */}
      {categories.map((category) => {
        const templates = getTemplatesByCategory(category)
        return (
          <div key={category} className="mb-12">
            <h2 className="text-lg font-bold text-kursto-text mb-4 pb-2 border-b-2 border-kursto-gold/50">
              {category}
            </h2>

            <div className="space-y-3">
              {templates.map((template, idx) => (
                <div
                  key={template.id}
                  className="bg-white rounded-lg border border-gray-200 p-5 hover:border-kursto-gold hover:shadow-md transition-all"
                >
                  {/* Timeline marker */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-kursto-brown text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </div>
                      {idx < templates.length - 1 && (
                        <div className="w-0.5 h-12 bg-kursto-gold/30 mt-2"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-base font-bold text-kursto-text">{template.name}</h3>
                          <p className="text-xs text-gray-500 italic mt-1">{template.description}</p>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => handlePreview(template)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Preview"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={() => handleEdit(template)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Send Test"
                          >
                            <Send className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      {/* Subject line preview */}
                      <div className="bg-gray-50 rounded px-3 py-2 text-xs font-mono text-gray-700 mt-3 border-l-2 border-kursto-gold">
                        <span className="text-gray-500">Subject: </span>
                        {template.subject}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {/* Info Box */}
      <div className="bg-kursto-cream border border-kursto-gold/50 rounded-lg p-4 mt-8">
        <p className="text-sm text-kursto-text">
          <strong>Email Sending:</strong> Configure your email provider (Resend or SMTP) in Settings. All emails are sent from <strong>hello@kursto.com</strong> with the KURSTO brand style applied.
        </p>
      </div>

      {/* Modals */}
      {showPreview && selectedTemplate && (
        <EmailPreviewModal
          template={selectedTemplate}
          onClose={() => {
            setShowPreview(false)
            setSelectedTemplate(null)
          }}
        />
      )}

      {showEdit && selectedTemplate && (
        <EmailEditModal
          template={selectedTemplate}
          onClose={() => {
            setShowEdit(false)
            setSelectedTemplate(null)
          }}
        />
      )}
    </div>
  )
}
