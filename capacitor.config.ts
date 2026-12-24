import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vantoqe.app',
  appName: 'Vantoqe',
  webDir: 'www',
  bundledWebRuntime: false,
  // Load the live Vantoqe website so web changes deployed to Vercel
  // are reflected in the installed app without rebuilding the APK.
  server: {
    url: 'https://my-vantoqe-project.vercel.app',
    cleartext: false,
    allowNavigation: ['my-vantoqe-project.vercel.app']
  }
};

export default config;
