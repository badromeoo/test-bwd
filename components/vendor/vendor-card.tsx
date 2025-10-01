import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { MapPin, Clock, DollarSign } from 'lucide-react'

interface VendorCardProps {
  listing: {
    id: string
    title: string
    category: string
    description: string
    priceRange: string
    location: string
    openingHours?: string
    slug: string
    images: string[]
    vendor: {
      name: string
    }
  }
}

export function VendorCard({ listing }: VendorCardProps) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold line-clamp-2">
              {listing.title}
            </CardTitle>
            <CardDescription className="capitalize">
              {listing.category.toLowerCase()}
            </CardDescription>
          </div>
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
            {listing.category.charAt(0) + listing.category.slice(1).toLowerCase()}
          </span>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 line-clamp-3">
          {listing.description}
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{listing.location}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{listing.priceRange}</span>
          </div>
          
          {listing.openingHours && (
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
              <span>{listing.openingHours}</span>
            </div>
          )}
        </div>
        
        <div className="pt-4 border-t">
          <p className="text-xs text-gray-500 mb-3">
            By {listing.vendor.name}
          </p>
          <Button asChild className="w-full">
            <Link href={`/store/${listing.slug}`}>
              View Details
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}