import { getPayload } from 'payload'
import config from '@/payload.config'
import React from 'react'
import Link from 'next/link'
import { SearchBar } from '@/components/search-bar'
import { VehicleCard } from '@/components/vehicle-card'
import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

export default async function HomePage() {
  const payload = await getPayload({ config: await config })
  
  const featuredVehicles = await payload.find({
    collection: 'vehicles',
    where: { featured: { equals: true } },
    limit: 6,
    depth: 2,
  })

  const latestVehicles = await payload.find({
    collection: 'vehicles',
    sort: '-createdAt',
    limit: 8,
    depth: 2,
  })

  const agencies = await payload.find({
    collection: 'agencies',
    limit: 6,
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader variant="full" />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover"
            alt="Background"
          />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Encontre seu próximo veículo em <span className="text-blue-500">Itabira-MG</span>
          </h1>
          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
            O maior portal de classificados automotivos da região. Carros, motos e utilitários das melhores agências.
          </p>
          
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-16">
        {/* Destaques */}
        <section className="mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">VEÍCULOS EM DESTAQUE</h2>
              <div className="h-1 w-20 bg-blue-600 mt-2"></div>
            </div>
            <Button variant="link" asChild className="text-blue-600 font-bold">
              <Link href="/veiculos">Ver todos <ChevronRight size={16} /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.docs.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </section>

        {/* Agências */}
        <section className="mb-20 bg-white p-12 rounded-3xl shadow-sm">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">AGÊNCIAS PARCEIRAS</h2>
            <p className="text-muted-foreground mt-2">Compre com segurança nas melhores lojas de Itabira</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {agencies.docs.map((agency: any) => (
              <div key={agency.id} className="grayscale hover:grayscale-0 transition-all flex flex-col items-center">
                {agency.logo?.url && (
                  <img src={agency.logo.url} alt={agency.name} className="h-16 object-contain mb-2" />
                )}
                <span className="text-xs font-bold text-center">{agency.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Últimos Cadastrados */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">ÚLTIMAS OFERTAS</h2>
              <div className="h-1 w-20 bg-blue-600 mt-2"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestVehicles.docs.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="text-2xl font-black mb-6">ITABIRA VEÍCULOS</h3>
            <p className="text-gray-400 max-w-md">
              Conectando compradores e vendedores de veículos em Itabira-MG desde 2024. 
              A maior vitrine automotiva da cidade.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Links Úteis</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/veiculos" className="hover:text-white">Classificados</Link></li>
              <li><Link href="/anunciar" className="hover:text-white">Anunciar Veículo</Link></li>
              <li><Link href="/agencias" className="hover:text-white">Agências</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Para Lojistas</h4>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Área do Anunciante</Button>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          &copy; 2024 Itabira Veículos Marketplace. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  )
}