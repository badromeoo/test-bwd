'use server'

import { prisma } from '@/lib/prisma'

export async function searchVendors(keyword: string, category: string) {
  try {
    const whereClause: any = {
      published: true,
    }

    // Add keyword search
    if (keyword && keyword.trim()) {
      whereClause.OR = [
        {
          title: {
            contains: keyword.trim(),
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: keyword.trim(),
            mode: 'insensitive',
          },
        },
        {
          location: {
            contains: keyword.trim(),
            mode: 'insensitive',
          },
        },
      ]
    }

    // Add category filter
    if (category && category.trim()) {
      whereClause.category = category
    }

    const listings = await prisma.vendorListing.findMany({
      where: whereClause,
      include: {
        vendor: {
          select: {
            name: true,
          },
        },
      },
      orderBy: [
        { createdAt: 'desc' },
      ],
    })

    return listings
  } catch (error) {
    console.error('Error searching vendors:', error)
    return []
  }
}

export async function getVendorsByCategory(category: string) {
  try {
    const listings = await prisma.vendorListing.findMany({
      where: {
        published: true,
        category: category as any,
      },
      include: {
        vendor: {
          select: {
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return listings
  } catch (error) {
    console.error('Error fetching vendors by category:', error)
    return []
  }
}

export async function getFeaturedVendors(limit: number = 6) {
  try {
    const listings = await prisma.vendorListing.findMany({
      where: {
        published: true,
      },
      include: {
        vendor: {
          select: {
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    })

    return listings
  } catch (error) {
    console.error('Error fetching featured vendors:', error)
    return []
  }
}