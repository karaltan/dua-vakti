import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vakitdua.app',
  appName: 'Vakit Dua',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#0D1311',
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_vakit_dua',
      iconColor: '#0F5C46',
    },
  },
};

export default config;
