import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'jarvis-hud-web-g1vjhlex',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_R_enrdTWAasbSbjQxMFCpeHexnWWpvaj',
  authRequired: false,
  auth: { mode: 'managed' },
})
