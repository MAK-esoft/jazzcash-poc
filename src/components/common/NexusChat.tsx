import { useEffect } from 'react';

/**
 * Embeds the Nexus V2 chat widget (floating launcher). Mounted once per route.
 *
 * The widget script is served by the Nexus frontend (localhost:8080) and talks
 * to the Nexus backend (localhost:3000). Config lives in `nexusConfig` below so
 * it can be swapped for a hosted URL when moving off local dev.
 */

interface NexusTheme {
  mode?: 'light' | 'dark' | 'system' | string;
  /** Launcher icon, panel header, buttons, focus rings. */
  primaryColor?: string;
  /** Assistant avatar, badges, gradients, typing dots. */
  accentColor?: string;
  /** Optional second gradient stop (defaults to accentColor). */
  secondaryAccentColor?: string;
  /** User message bubble (defaults to a shade of accentColor). */
  userBubbleColor?: string;
  /** Chat surface background. */
  backgroundColor?: string;
  /** Corner radius for controls/cards. */
  borderRadius?: string;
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

const WIDGET_SRC = 'https://nexus-dev.esoftsols.com/nexus-v2-demos/widget/nexus-v2-chat-widget.js';

const nexusConfig: NexusInitOptions = {
  apiBaseUrl: 'https://nexus-dev-api.esoftsols.com',
  apiKey: import.meta.env.VITE_NEXUS_API_KEY,
  agentId: 18,
  clientApp: 'jazzcash-clone',
  dedicatedRoute: 'https://nexus-dev.esoftsols.com/nexus-v2/chat',
  defaultMode: 'launcher',
  theme: {
    mode: 'light',
    primaryColor: '#ED1C24', // JazzCash brand red — launcher, header, buttons, focus
    accentColor: '#F6A51F', // JazzCash gold — avatar, badges, typing dots, gradient start
    secondaryAccentColor: '#ED1C24', // gold→red flame gradient, echoing the logo/hero
    userBubbleColor: '#ED1C24', // user messages in brand red
    backgroundColor: '#FFFFFF', // bright white chat surface
    borderRadius: '1rem', // matches the app's rounded-card language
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
