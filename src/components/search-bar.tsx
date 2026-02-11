'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SearchBar() {
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implementar lógica de busca
    router.push('/veiculos')
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-5xl mx-auto bg-white p-4 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-5 gap-3">
      <div className="md:col-span-2">
        <Input placeholder="Marca ou modelo..." className="h-12" />
      </div>
      
      <Select>
        <SelectTrigger className="h-12">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="car">Carros</SelectItem>
          <SelectItem value="moto">Motos</SelectItem>
          <SelectItem value="truck">Caminhões</SelectItem>
        </SelectContent>
      </Select>

      <Select>
        <SelectTrigger className="h-12">
          <SelectValue placeholder="Preço Máx." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="50000">Até R$ 50k</SelectItem>
          <SelectItem value="100000">Até R$ 100k</SelectItem>
          <SelectItem value="200000">Até R$ 200k</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" className="h-12 bg-blue-700 hover:bg-blue-800 text-white font-bold">
        <Search className="mr-2 h-4 w-4" /> BUSCAR
      </Button>
    </form>
  )
}