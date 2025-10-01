import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Heart, Search, Users, Star } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-pink-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">Wedding Vendor Directory</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/store" className="text-gray-700 hover:text-gray-900">
                Browse Vendors
              </Link>
              <Link href="/artikel" className="text-gray-700 hover:text-gray-900">
                Articles
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900">
                Contact
              </Link>
              <Link href="/login" className="text-gray-700 hover:text-gray-900">
                Sign In
              </Link>
              <Link href="/register" className="text-gray-700 hover:text-gray-900">
                Become a Vendor
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Find Your Perfect
            <span className="text-pink-600"> Wedding Vendors</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Discover and connect with the best wedding professionals for your special day. 
            From photographers to venues, we have everything you need to make your wedding perfect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-4">
              <Link href="/store">
                <Search className="h-5 w-5 mr-2" />
                Browse Vendors
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
              <Link href="/register">
                <Users className="h-5 w-5 mr-2" />
                Become a Vendor
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Directory?
            </h2>
            <p className="text-lg text-gray-600">
              We make it easy to find and connect with the best wedding vendors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Search className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                <CardTitle>Easy Search</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Browse through hundreds of verified wedding vendors by category, location, and budget
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Star className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                <CardTitle>Quality Assured</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  All our vendors are carefully vetted to ensure you get the best service for your wedding
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                <CardTitle>Perfect Match</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Find vendors that match your style, budget, and vision for your perfect wedding day
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Plan Your Wedding?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Start exploring our directory of amazing wedding vendors today
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-4">
            <Link href="/store">
              Get Started
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Heart className="h-6 w-6 text-pink-400 mr-2" />
                <span className="font-bold text-lg">Wedding Vendor Directory</span>
              </div>
              <p className="text-gray-400">
                Connecting couples with the best wedding vendors for their perfect day.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Couples</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/store" className="hover:text-white">Browse Vendors</Link></li>
                <li><Link href="/search" className="hover:text-white">Search</Link></li>
                <li><Link href="/artikel" className="hover:text-white">Wedding Articles</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Vendors</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/register" className="hover:text-white">Join Directory</Link></li>
                <li><Link href="/login" className="hover:text-white">Vendor Login</Link></li>
                <li><Link href="/vendor/dashboard" className="hover:text-white">Dashboard</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Wedding Vendor Directory. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
