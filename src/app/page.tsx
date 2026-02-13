'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { STORAGE_KEYS } from '@/constants'

export default function Home() {
  const router = useRouter()
  const token = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) : null

  useEffect(() => {
    if (token) {
      router.replace('/dashboard')
    } else {
      router.replace('/login')
    }
  }, [token, router])

  return null 
}