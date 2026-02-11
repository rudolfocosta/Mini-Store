import type { CollectionConfig } from 'payload'
import { admins, anyone } from './access'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  admin: {
    useAsTitle: 'model',
  },
  access: {
    read: anyone,
    create: admins, // Por enquanto admin, depois expandiremos para agências
    update: admins,
    delete: admins,
  },
  fields: [
    {
      name: 'make',
      type: 'text',
      required: true,
      label: 'Marca',
    },
    {
      name: 'model',
      type: 'text',
      required: true,
      label: 'Modelo',
    },
    {
      name: 'version',
      type: 'text',
      label: 'Versão',
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      label: 'Ano',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      label: 'Preço',
    },
    {
      name: 'km',
      type: 'number',
      required: true,
      label: 'Quilometragem',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Carro', value: 'car' },
        { label: 'Moto', value: 'moto' },
        { label: 'Caminhão', value: 'truck' },
        { label: 'Utilitário', value: 'utility' },
      ],
      label: 'Tipo de Veículo',
    },
    {
      name: 'fuel',
      type: 'select',
      options: [
        { label: 'Flex', value: 'flex' },
        { label: 'Gasolina', value: 'gasoline' },
        { label: 'Etanol', value: 'ethanol' },
        { label: 'Diesel', value: 'diesel' },
        { label: 'Híbrido/Elétrico', value: 'electric' },
      ],
      label: 'Combustível',
    },
    {
      name: 'transmission',
      type: 'select',
      options: [
        { label: 'Manual', value: 'manual' },
        { label: 'Automático', value: 'automatic' },
      ],
      label: 'Câmbio',
    },
    {
      name: 'images',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
      label: 'Galeria de Fotos',
    },
    {
      name: 'agency',
      type: 'relationship',
      relationTo: 'agencies',
      required: true,
      label: 'Agência Anunciante',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      label: 'Anúncio em Destaque (Pago)',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Observações do Veículo',
    },
  ],
}