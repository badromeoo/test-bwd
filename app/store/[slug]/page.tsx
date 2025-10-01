import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/contact-form'
import { MapPin, Clock, DollarSign, ExternalLink, Play } from 'lucide-react'

// Disable static generation to avoid database calls during build
export const dynamic = 'force-dynamic'

interface VendorDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function VendorDetailPage({ params }: VendorDetailPageProps) {
  const { slug } = await params
  
  const listing = await prisma.vendorListing.findUnique({
    where: { 
      slug: slug,
      published: true 
    },
    include: {
      vendor: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  })

  if (!listing) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {listing.title}
              </h1>
              <p className="text-lg text-gray-600 capitalize">
                {listing.category.toLowerCase()}
              </p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {listing.category.charAt(0) + listing.category.slice(1).toLowerCase()}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              <span>{listing.location}</span>
            </div>
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              <span>{listing.priceRange}</span>
            </div>
            {listing.openingHours && (
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>{listing.openingHours}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {listing.description}
                </p>
              </CardContent>
            </Card>

            {/* Video */}
            {listing.videoUrl && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="h-5 w-5 mr-2" />
                    Video
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                    <a
                      href={listing.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:text-blue-800"
                    >
                      <Play className="h-8 w-8 mr-2" />
                      Watch Video
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Google Maps */}
            {listing.gmapsUrl && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-700">{listing.location}</p>
                    
                    {/* Try to embed Google Maps */}
                    {listing.gmapsUrl.includes('embed') ? (
                      <div className="aspect-video rounded-lg overflow-hidden">
                        <iframe
                          src={listing.gmapsUrl}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={`Map of ${listing.location}`}
                        />
                      </div>
                    ) : (
                      <div className="bg-gray-100 rounded-lg p-6 text-center">
                        <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <Button variant="outline" asChild>
                          <a
                            href={listing.gmapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center"
                          >
                            View on Google Maps
                            <ExternalLink className="h-4 w-4 ml-2" />
                          </a>
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact Form */}
            <ContactForm vendorId={listing.vendorId} vendorName={listing.vendor.name} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Vendor Info */}
            <Card>
              <CardHeader>
                <CardTitle>Vendor Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900">{listing.vendor.name}</p>
                  <p className="text-sm text-gray-600">{listing.vendor.email}</p>
                </div>
                
                <div className="pt-4 border-t">
                  {listing.contactLink ? (
                    <Button className="w-full" size="lg" asChild>
                      <a
                        href={listing.contactLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {listing.ctaText}
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </a>
                    </Button>
                  ) : (
                    <Button 
                      className="w-full" 
                      size="lg"
                      onClick={() => {
                        document.getElementById('contact-form')?.scrollIntoView({ 
                          behavior: 'smooth' 
                        })
                      }}
                    >
                      {listing.ctaText}
                    </Button>
                  )}
                  <p className="text-xs text-gray-500 text-center mt-2">
                    Contact vendor for booking and inquiries
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Gallery Placeholder */}
            {listing.images.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Gallery</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {listing.images.slice(0, 4).map((image: string, index: number) => (
                      <div
                        key={index}
                        className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center"
                      >
                        <span className="text-gray-500">Image {index + 1}</span>
                      </div>
                    ))}
                  </div>
                  {listing.images.length > 4 && (
                    <p className="text-sm text-gray-600 mt-2 text-center">
                      +{listing.images.length - 4} more images
                    </p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}