import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { MapPin, Calendar, Gauge } from 'lucide-react'

interface VehicleCardProps {
  vehicle: any
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const mainImage = vehicle.images?.[0]?.image?.url || '/placeholder-car.jpg'
  
  return (
    <Link href={`/veiculos/${vehicle.id}`}>
      <Card className={`group overflow-hidden transition-all hover:shadow-xl ${vehicle.featured ? 'border-blue-500 border-2' : ''}`}>
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={mainImage}
            alt={`${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          {vehicle.featured && (
            <Badge className="absolute top-2 left-2 bg-blue-600">DESTAQUE</Badge>
          )}
          <Badge variant="secondary" className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm">
            {vehicle.type === 'car' ? 'Carro' : vehicle.type === 'moto' ? 'Moto' : 'Utilitário'}
          </Badge>
        </div>
        
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-bold text-lg leading-tight">{vehicle.make} {vehicle.model}</h3>
              <p className="text-sm text-muted-foreground">{vehicle.version}</p>
            </div>
          </div>
          
          <div className="text-2xl font-black text-blue-700 mb-4">
            R$ {vehicle.price.toLocaleString('pt-BR')}
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              {vehicle.year}
            </div>
            <div className="flex items-center gap-1">
              <Gauge size={14} />
              {vehicle.km.toLocaleString()} km
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 border-t mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            Itabira - MG
          </div>
          <span className="font-medium text-gray-900">{vehicle.agency?.name}</span>
        </CardFooter>
      </Card>
    </Link>
  )
}