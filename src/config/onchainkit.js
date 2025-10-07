import { base } from 'wagmi/chains'

export const ONCHAINKIT_CONFIG = {
  apiKey: import.meta.env.VITE_ONCHAINKIT_API_KEY,
  chain: base,
  schemaId: '0xf8b05c79f090979bf4a80270aba232dff11a10d9ca55c4f88de95317970f0de9', // Attestation schema for gifts
}