import { getPayload } from 'payload'
import config from '@/payload.config'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { MessageCircle, Phone, Calendar, Gauge, Fuel, Settings } from 'lucide-react'
import { Agency, Media } from '@/payload-types'

export default async function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const payload = await getPayload({ config: await config })
  
  const vehicle = await payload.findByID({
    collection: 'vehicles',
    id,
    depth: 2,
  })

  if (!vehicle) return notFound()

  const agency = vehicle.agency as Agency
  const images = vehicle.images || []
  const mainImage = (images[0]?.image as Media)?.url || '/placeholder.jpg'

  const whatsappLink = `https://wa.me/55${agency?.whatsapp}?text=Olá, vi o anúncio do ${vehicle.make} ${vehicle.model} no Itabira Veículos e gostaria de mais informações.`

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader variant="full" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Galeria e Info Principal */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-video relative">
                <Image
                  src={mainImage}
                  alt={vehicle.model}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2 p-2">
                {images.slice(1, 5).map((img: any, i: number) => {
                  const url = (img.image as Media)?.url
                  if (!url) return null
                  return (
                    <div key={i} className="aspect-square relative rounded-lg overflow-hidden">
                      <Image src={url} alt="Thumb" fill className="object-cover" />
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <h1 className="text-4xl font-black text-gray-900 mb-2">
                {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-xl text-muted-foreground mb-6">{vehicle.version}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                  <Calendar className="text-blue-600 mb-2" />
                  <span className="text-xs text-muted-foreground">Ano</span>
                  <span className="font-bold">{vehicle.year}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                  <Gauge className="text-blue-600 mb-2" />
                  <span className="text-xs text-muted-foreground">KM</span>
                  <span className="font-bold">{vehicle.km.toLocaleString()}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                  <Fuel className="text-blue-600 mb-2" />
                  <span className="text-xs text-muted-foreground">Combustível</span>
                  <span className="font-bold capitalize">{vehicle.fuel}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                  <Settings className="text-blue-600 mb-2" />
                  <span className="text-xs text-muted-foreground">Câmbio</span>
                  <span className="font-bold capitalize">{vehicle.transmission}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">Descrição</h3>
              <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                {vehicle.description || 'Nenhuma observação adicional informada.'}
              </p>
            </div>
          </div>

          {/* Sidebar de Contato */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-blue-600 sticky top-24">
              <div className="text-4xl font-black text-blue-700 mb-6">
                R$ {vehicle.price.toLocaleString('pt-BR')}
              </div>
              
              <div className="space-y-4">
                <Button asChild className="w-full h-14 bg-green-600 hover:bg-green-700 text-lg font-bold">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2" /> WHATSAPP
                  </a>
                </Button>
                <Button variant="outline" className="w-full h-14 text-lg font-bold">
                  <Phone className="mr-2" /> {agency?.phone}
                </Button>
              </div>

              <Separator className="my-8" />

              <div className="flex items-center gap-4">
                {(agency?.logo as Media)?.url && (
                  <img src={(agency.logo as Media).url!} alt="Logo" className="w-16 h-16 object-contain" />
                )}
                <div>
                  <h4 className="font-bold text-gray-900">{agency?.name}</h4>
                  <p className="text-xs text-muted-foreground">{agency?.address}</p>
                </div>
              </div>
              
              <Button variant="link" asChild className="w-full mt-4 text-blue-600">
                <Link href={`/agencias/${agency?.id}`}>Ver estoque da loja</Link>
              </Button>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}