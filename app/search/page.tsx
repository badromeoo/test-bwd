import { searchVendors } from '@/app/store/actions'
import { VendorCard } from '@/components/vendor/vendor-card'
import { SearchBar } from '@/components/search-bar'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

// Disable static generation to avoid database calls during build
export const dynamic = 'force-dynamic'

interface SearchPageProps {
  searchParams: Promise<{
    keyword?: string
    category?: string
  }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams
  const keyword = params.keyword || ''
  const category = params.category || ''

  const listings = await searchVendors(keyword, category)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/store">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Store
                </Link>
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
            </div>
          </div>
          
          {/* Search Bar */}
          <SearchBar 
            defaultKeyword={keyword}
            defaultCategory={category}
            className="max-w-2xl"
          />
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            {listings.length > 0 ? (
              <>
                Found <span className="font-semibold">{listings.length}</span> vendor{listings.length !== 1 ? 's' : ''}
                {keyword && (
                  <> for "<span className="font-semibold">{keyword}</span>"</>
                )}
                {category && (
                  <> in <span className="font-semibold">{category.toLowerCase()}</span></>
                )}
              </>
            ) : (
              <>
                No vendors found
                {keyword && (
                  <> for "<span className="font-semibold">{keyword}</span>"</>
                )}
                {category && (
                  <> in <span className="font-semibold">{category.toLowerCase()}</span></>
                )}
              </>
            )}
          </p>
        </div>

        {/* Results Grid */}
        {listings.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              No vendors found
            </h2>
            <p className="text-gray-600 mb-6">
              Try adjusting your search criteria or browse all vendors.
            </p>
            <Button asChild>
              <Link href="/store">Browse All Vendors</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing: any) => (
              <VendorCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}