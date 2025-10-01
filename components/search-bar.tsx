'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search } from 'lucide-react'

const VENDOR_CATEGORIES = [
  { value: '', label: 'All Categories' },
  { value: 'PHOTOGRAPHER', label: 'Photographer' },
  { value: 'VIDEOGRAPHER', label: 'Videographer' },
  { value: 'VENUE', label: 'Venue' },
  { value: 'CATERING', label: 'Catering' },
  { value: 'DECORATION', label: 'Decoration' },
  { value: 'MUSIC', label: 'Music' },
  { value: 'MAKEUP', label: 'Makeup' },
  { value: 'FLOWERS', label: 'Flowers' },
  { value: 'DRESS', label: 'Dress' },
  { value: 'CAKE', label: 'Cake' },
  { value: 'INVITATION', label: 'Invitation' },
  { value: 'TRANSPORTATION', label: 'Transportation' },
  { value: 'OTHER', label: 'Other' }
]

interface SearchBarProps {
  className?: string
  defaultKeyword?: string
  defaultCategory?: string
}

export function SearchBar({ className, defaultKeyword = '', defaultCategory = '' }: SearchBarProps) {
  const [keyword, setKeyword] = useState(defaultKeyword)
  const [category, setCategory] = useState(defaultCategory)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    
    const searchParams = new URLSearchParams()
    if (keyword.trim()) {
      searchParams.set('keyword', keyword.trim())
    }
    if (category) {
      searchParams.set('category', category)
    }
    
    router.push(`/search?${searchParams.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className={`flex gap-2 ${className}`}>
      <div className="flex-1 min-w-0">
        <Input
          type="text"
          placeholder="Search vendors..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full"
        />
      </div>
      <div className="w-48">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {VENDOR_CATEGORIES.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" size="icon">
        <Search className="h-4 w-4" />
      </Button>
    </form>
  )
}