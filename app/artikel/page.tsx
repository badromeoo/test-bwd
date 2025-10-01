import { getPublishedArticles } from './actions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'

// Disable static generation to avoid database calls during build
export const dynamic = 'force-dynamic'

export default async function ArtikelPage() {
  const articles = await getPublishedArticles()

  const formatDate = (date: Date | null) => {
    if (!date) return 'No date'
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Wedding Articles & Tips
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover helpful tips, trends, and inspiration for your perfect wedding day
            </p>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              No articles available yet
            </h2>
            <p className="text-gray-600 mb-6">
              Check back soon for helpful wedding tips and inspiration!
            </p>
            <Button asChild>
              <Link href="/store">Browse Vendors</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: any) => (
              <Card key={article.id} className="h-full hover:shadow-lg transition-shadow">
                {/* Image placeholder */}
                <div className="aspect-video bg-gray-200 rounded-t-lg">
                  {article.imageUrl ? (
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-gray-500">No image</span>
                    </div>
                  )}
                </div>
                
                <CardHeader>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{formatDate(article.publishedAt || article.createdAt)}</span>
                  </div>
                  <CardTitle className="text-xl font-semibold line-clamp-2">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <Button variant="outline" asChild className="w-full">
                    <Link href={`/artikel/${article.slug}`} className="flex items-center justify-center">
                      Read More
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}