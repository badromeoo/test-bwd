'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function submitContactForm(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const message = formData.get('message') as string
    const vendorId = formData.get('vendorId') as string

    if (!name || !email || !message) {
      throw new Error('Required fields are missing')
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format')
    }

    await prisma.contactSubmission.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        vendorId: vendorId || null,
      },
    })

    revalidatePath('/contact')
    return { success: true, message: 'Your message has been sent successfully!' }
  } catch (error) {
    console.error('Error submitting contact form:', error)
    return { 
      success: false, 
      message: error instanceof Error ? error.message : 'Failed to send message'
    }
  }
}