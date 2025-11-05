// src/sanity.ts
import { createClient } from '@sanity/client'

export const sanity = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID as string,
  dataset: import.meta.env.VITE_SANITY_DATASET as string,
  apiVersion: '2025-01-01',
  token: import.meta.env.VITE_SANITY_TOKEN as string,
  useCdn: false,
})