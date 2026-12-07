import { defineConfig } from '@stiqr/infra'

export default defineConfig({
  project: 'stiqr',
  environments: ['production', 'preview'],
  // The secrets no longer name the Mac's age key (2026-12-07): zbc opens them through the Key Broker, signed in as James, or with the offline key.
  keyBroker: { url: 'https://keys.zabaca.com' },
})
