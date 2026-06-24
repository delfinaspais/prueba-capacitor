import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
	appId: 'com.agendademo.app',
	appName: 'Agenda Demo',
	webDir: 'build',
	server: {
		androidScheme: 'https'
	}
};

export default config;
