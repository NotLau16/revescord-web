import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    "name": "revescord-web",
    "compatibilityDate": "2026-12-24",
    "observability": {
      "enabled": true,
      "traces": {
        "enabled": true
      }
    },
    "assets": {
      "notFoundHandling": "single-page-application"
    }
  }
} satisfies CloudflareConfig;
