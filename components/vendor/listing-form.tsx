'use client'

import { useState } from 'react'
import { createVendorListing } from '@/app/vendor/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const VENDOR_CATEGORIES = [
  'PHOTOGRAPHER',
  'VIDEOGRAPHER', 
  'VENUE',
  'CATERING',
  'DECORATION',
  'MUSIC',
  'MAKEUP',
  'FLOWERS',
  'DRESS',
  'CAKE',
  'INVITATION',
  'TRANSPORTATION',
  'OTHER'
]

export function VendorListingForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (formData: FormData) => {
    setLoading(true)
    setError('')
    
    try {
      await createVendorListing(formData)
    } catch (err: any) {
      setError(err.message || 'Failed to create listing')
      setLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded">
          {error}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            name="title"
            required
            placeholder="e.g., Premium Wedding Photography"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Select name="category" required>
            <SelectTrigger>
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {VENDOR_CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category.charAt(0) + category.slice(1).toLowerCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          name="description"
          required
          rows={4}
          placeholder="Describe your services in detail..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="priceRange">Price Range *</Label>
          <Input
            id="priceRange"
            name="priceRange"
            required
            placeholder="e.g., $1,000 - $3,000"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="openingHours">Opening Hours</Label>
          <Input
            id="openingHours"
            name="openingHours"
            placeholder="e.g., Mon-Fri 9AM-6PM"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location *</Label>
        <Input
          id="location"
          name="location"
          required
          placeholder="e.g., New York, NY"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="gmapsUrl">Google Maps URL</Label>
        <Input
          id="gmapsUrl"
          name="gmapsUrl"
          type="url"
          placeholder="https://maps.google.com/..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="ctaText">Call-to-Action Text</Label>
          <Input
            id="ctaText"
            name="ctaText"
            placeholder="Contact Us"
            defaultValue="Contact Us"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="contactLink">Contact Link</Label>
          <Input
            id="contactLink"
            name="contactLink"
            type="url"
            placeholder="https://yourwebsite.com/contact"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="videoUrl">Video URL</Label>
        <Input
          id="videoUrl"
          name="videoUrl"
          type="url"
          placeholder="https://youtube.com/..."
        />
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="published"
          name="published"
          value="true"
          className="rounded border-gray-300"
        />
        <Label htmlFor="published">Publish immediately</Label>
      </div>

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Listing'}
        </Button>
      </div>
    </form>
  )
}