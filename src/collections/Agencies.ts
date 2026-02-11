import type { CollectionConfig } from 'payload'
import { admins, adminsOnly, anyone } from './access'

export const Agencies: CollectionConfig = {
  slug: 'agencies',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: anyone,
    create: admins,
    update: admins,
    delete: admins,
    admin: adminsOnly,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nome da Agência',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      label: 'Telefone Fixo',
    },
    {
      name: 'whatsapp',
      type: 'text',
      required: true,
      label: 'WhatsApp (apenas números)',
    },
    {
      name: 'address',
      type: 'text',
      required: true,
      label: 'Endereço em Itabira',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Sobre a Agência',
    },
  ],
}