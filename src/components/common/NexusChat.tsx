import { useEffect } from 'react';

/**
 * Embeds the Nexus V2 chat widget (floating launcher). Mounted once per route.
 *
 * The widget script is served by the Nexus frontend (localhost:8080) and talks
 * to the Nexus backend (localhost:3000). Config lives in `nexusConfig` below so
 * it can be swapped for a hosted URL when moving off local dev.
 */

interface NexusTheme {
  /** Drives the launcher bubble gradient and accent color. */
  primaryColor?: string;
  mode?: 'light' | 'dark' | string;
}

interface NexusInitOptions {
  apiBaseUrl: string;
  apiKey: string;
  agentId: number;
  clientApp: string;
  dedicatedRoute: string;
  defaultMode: 'launcher' | 'inline' | string;
  theme?: NexusTheme;
}

interface NexusV2ChatApi {
  init: (options: NexusInitOptions) => void;
  destroy?: () => void;
}

declare global {
  interface Window {
    NexusV2Chat?: NexusV2ChatApi;
  }
}

const WIDGET_SRC = 'http://localhost:8080/nexus-v2-demos/widget/nexus-v2-chat-widget.js';

const nexusConfig: NexusInitOptions = {
  apiBaseUrl: 'http://localhost:3000',
  apiKey: import.meta.env.VITE_NEXUS_API_KEY,
  agentId: 1,
  clientApp: 'jazzcash-clone',
  dedicatedRoute: 'http://localhost:8080/nexus-v2/chat',
  defaultMode: 'launcher',
  theme: {
    primaryColor: '#ED1C24', // JazzCash brand red — launcher bubble + accents
    mode: 'light',
  },
};

export default function NexusChat() {
  useEffect(() => {
    // If the widget is already loaded (e.g. StrictMode remount), just re-init.
    if (window.NexusV2Chat) {
      window.NexusV2Chat.init(nexusConfig);
      return () => window.NexusV2Chat?.destroy?.();
    }

    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.defer = true;
    script.dataset.nexusWidget = 'true';
    script.onload = () => window.NexusV2Chat?.init(nexusConfig);
    document.body.appendChild(script);

    return () => {
      window.NexusV2Chat?.destroy?.();
      script.remove();
    };
  }, []);

  return null;
}
