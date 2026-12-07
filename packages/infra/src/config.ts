interface ZbcConfig {
  project: string
  environments: string[]
  keyBroker?: { url: string; audience?: string; rootToken?: string }
}

export function defineConfig(config: ZbcConfig): ZbcConfig {
  return config
}
