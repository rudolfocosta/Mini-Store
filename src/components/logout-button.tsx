'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/users/logout', {
        method: 'POST',
      })

      if (response.ok) {
        router.push('/')
        router.refresh()
      } else {
        console.error('Falha ao sair')
      }
    } catch (error) {
      console.error('Ocorreu um erro ao sair', error)
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className="hover:bg-gray-100 text-gray-700"
      onClick={handleLogout}
    >
      Sair
    </Button>
  )
}