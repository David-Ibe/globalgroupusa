import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Global Group USA',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
  theme: {
    colors: {
      default: {
        mainNavigation: {
          bg: '#0f172a',
          fg: '#ffffff',
        },
        primary: {
          bg: '#d97706',
          fg: '#ffffff',
        },
      },
    },
  },
})

