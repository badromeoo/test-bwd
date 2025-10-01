'use client'

import { useState } from 'react'
import { submitContactForm } from '@/app/contact/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ContactFormProps {
  vendorId?: string
  vendorName?: string
}

export function ContactForm({ vendorId, vendorName }: ContactFormProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleSubmit = async (formData: FormData) => {
    setLoading(true)
    setMessage(null)

    if (vendorId) {
      formData.append('vendorId', vendorId)
    }

    const result = await submitContactForm(formData)
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message })
      // Reset form
      const form = document.getElementById('contact-form') as HTMLFormElement
      form?.reset()
    } else {
      setMessage({ type: 'error', text: result.message })
    }
    
    setLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {vendorName ? `Contact ${vendorName}` : 'Contact Us'}
        </CardTitle>
        <CardDescription>
          {vendorName 
            ? 'Send a message to this vendor for inquiries or bookings.'
            : 'Get in touch with us. We\'d love to hear from you!'
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="contact-form" action={handleSubmit} className="space-y-4">
          {message && (
            <div
              className={`p-3 rounded text-sm ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your full name"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your.email@example.com"
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              name="message"
              required
              rows={6}
              placeholder={
                vendorName
                  ? 'Hi, I\'m interested in your services for my wedding...'
                  : 'How can we help you?'
              }
              disabled={loading}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}