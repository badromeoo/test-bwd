import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { VendorListingForm } from '@/components/vendor/listing-form'

export default function CreateListingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Create New Listing</CardTitle>
          <CardDescription>
            Create a new wedding vendor listing to showcase your services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VendorListingForm />
        </CardContent>
      </Card>
    </div>
  )
}