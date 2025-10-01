import { requireVendorRole } from '@/lib/auth/server'
import { prisma } from '@/lib/prisma'

export default async function VendorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // This will redirect if user is not authenticated or not a vendor
  const user = await requireVendorRole()

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                Vendor Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Welcome, {user.name}
              </span>
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  )
}