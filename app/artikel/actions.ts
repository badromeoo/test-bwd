'use server'

import { prisma } from '@/lib/prisma'

export async function getPublishedArticles() {
  try {
    const articles = await prisma.article.findMany({
      where: { published: true },
      select: {
        id: true,
        title: true,
        slug: true,
        imageUrl: true,
        publishedAt: true,
        createdAt: true,
      },
      orderBy: { publishedAt: 'desc' },
    })

    return articles
  } catch (error) {
    console.error('Error fetching articles:', error)
    return []
  }
}

export async function getArticleBySlug(slug: string) {
  try {
    const article = await prisma.article.findUnique({
      where: { 
        slug,
        published: true 
      },
    })

    return article
  } catch (error) {
    console.error('Error fetching article:', error)
    return null
  }
}

export async function getFeaturedArticles(limit: number = 3) {
  try {
    const articles = await prisma.article.findMany({
      where: { published: true },
      select: {
        id: true,
        title: true,
        slug: true,
        imageUrl: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: 'desc' },
      take: limit,
    })

    return articles
  } catch (error) {
    console.error('Error fetching featured articles:', error)
    return []
  }
}