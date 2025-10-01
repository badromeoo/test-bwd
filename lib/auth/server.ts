import { createServerSupabaseClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

export async function getCurrentUser() {
  const supabase = await createServerSupabaseClient()
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user
}

export async function getCurrentUserWithRole() {
  const user = await getCurrentUser()
  
  if (!user) {
    return null
  }

  const userWithRole = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  })

  return userWithRole
}

export async function requireAuth() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }
  
  return user
}

export async function requireVendorRole() {
  const userWithRole = await getCurrentUserWithRole()
  
  if (!userWithRole) {
    redirect('/login')
  }
  
  if (userWithRole.role !== 'VENDOR') {
    redirect('/store')
  }
  
  return userWithRole
}