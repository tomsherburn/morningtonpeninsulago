import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tomsherburn.morningtonpeninsulago',
  appName: 'Mornington Peninsula Go',
  webDir: 'dist',
  ios: {
    contentInset: 'always',
  },
  server: {
    allowNavigation: ['*.openstreetmap.org'],
  },
};

export default config;
