'use server'

import { getCurrentUserWithRole } from '@/lib/auth/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export async function createVendorListing(formData: FormData) {
  const user = await getCurrentUserWithRole()
  
  if (!user || user.role !== 'VENDOR') {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const priceRange = formData.get('priceRange') as string
  const openingHours = formData.get('openingHours') as string
  const location = formData.get('location') as string
  const gmapsUrl = formData.get('gmapsUrl') as string
  const ctaText = formData.get('ctaText') as string
  const contactLink = formData.get('contactLink') as string
  const videoUrl = formData.get('videoUrl') as string
  const published = formData.get('published') === 'true'

  if (!title || !category || !description || !priceRange || !location) {
    throw new Error('Required fields are missing')
  }

  const slug = generateSlug(title)
  
  // Check if slug already exists
  const existingListing = await prisma.vendorListing.findUnique({
    where: { slug }
  })
  
  if (existingListing) {
    throw new Error('A listing with this title already exists')
  }

  const listing = await prisma.vendorListing.create({
    data: {
      vendorId: user.id,
      title,
      category: category as any,
      description,
      priceRange,
      openingHours: openingHours || null,
      location,
      gmapsUrl: gmapsUrl || null,
      ctaText: ctaText || 'Contact Us',
      contactLink: contactLink || null,
      videoUrl: videoUrl || null,
      slug,
      published,
      images: [], // Will be updated separately with image upload
    },
  })

  revalidatePath('/vendor/dashboard')
  redirect('/vendor/dashboard')
}

export async function updateVendorListing(id: string, formData: FormData) {
  const user = await getCurrentUserWithRole()
  
  if (!user || user.role !== 'VENDOR') {
    throw new Error('Unauthorized')
  }

  // Check if listing belongs to the user
  const existingListing = await prisma.vendorListing.findFirst({
    where: { id, vendorId: user.id }
  })
  
  if (!existingListing) {
    throw new Error('Listing not found or unauthorized')
  }

  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const priceRange = formData.get('priceRange') as string
  const openingHours = formData.get('openingHours') as string
  const location = formData.get('location') as string
  const gmapsUrl = formData.get('gmapsUrl') as string
  const ctaText = formData.get('ctaText') as string
  const contactLink = formData.get('contactLink') as string
  const videoUrl = formData.get('videoUrl') as string
  const published = formData.get('published') === 'true'

  if (!title || !category || !description || !priceRange || !location) {
    throw new Error('Required fields are missing')
  }

  const slug = generateSlug(title)
  
  // Check if slug already exists (excluding current listing)
  const existingSlug = await prisma.vendorListing.findFirst({
    where: { 
      slug,
      NOT: { id }
    }
  })
  
  if (existingSlug) {
    throw new Error('A listing with this title already exists')
  }

  const listing = await prisma.vendorListing.update({
    where: { id },
    data: {
      title,
      category: category as any,
      description,
      priceRange,
      openingHours: openingHours || null,
      location,
      gmapsUrl: gmapsUrl || null,
      ctaText: ctaText || 'Contact Us',
      contactLink: contactLink || null,
      videoUrl: videoUrl || null,
      slug,
      published,
    },
  })

  revalidatePath('/vendor/dashboard')
  revalidatePath(`/store/${listing.slug}`)
  redirect('/vendor/dashboard')
}

export async function deleteVendorListing(id: string) {
  const user = await getCurrentUserWithRole()
  
  if (!user || user.role !== 'VENDOR') {
    throw new Error('Unauthorized')
  }

  // Check if listing belongs to the user
  const existingListing = await prisma.vendorListing.findFirst({
    where: { id, vendorId: user.id }
  })
  
  if (!existingListing) {
    throw new Error('Listing not found or unauthorized')
  }

  await prisma.vendorListing.delete({
    where: { id }
  })

  revalidatePath('/vendor/dashboard')
}