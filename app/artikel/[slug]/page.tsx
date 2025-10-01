import { getArticleBySlug, getFeaturedArticles } from '../actions'
import { notFound } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Calendar, ArrowLeft, ArrowRight } from 'lucide-react'

// Disable static generation to avoid database calls during build
export const dynamic = 'force-dynamic'

interface ArticleDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = await getFeaturedArticles(3)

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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <div className="mb-6">
          <Button variant="outline" asChild>
            <Link href="/artikel">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Articles
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          {/* Featured Image */}
          {article.imageUrl && (
            <div className="aspect-video bg-gray-200">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="p-8">
            <div className="flex items-center text-sm text-gray-600 mb-4">
              <Calendar className="h-4 w-4 mr-2" />
              <span>{formatDate(article.publishedAt || article.createdAt)}</span>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              {article.title}
            </h1>
            
            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.filter((related: any) => related.slug !== article.slug).slice(0, 3).map((related: any) => (
                <Card key={related.id} className="hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gray-200 rounded-t-lg">
                    {related.imageUrl ? (
                      <img
                        src={related.imageUrl}
                        alt={related.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-gray-500">No image</span>
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold line-clamp-2">
                      {related.title}
                    </CardTitle>
                    <CardDescription>
                      <div className="flex items-center text-sm">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>{formatDate(related.publishedAt)}</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button variant="outline" size="sm" asChild className="w-full">
                      <Link href={`/artikel/${related.slug}`} className="flex items-center justify-center">
                        Read More
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}