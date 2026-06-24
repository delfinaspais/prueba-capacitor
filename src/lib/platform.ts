import { Capacitor } from '@capacitor/core';

export function isNative(): boolean {
	return Capacitor.isNativePlatform();
}

export function isMobileViewport(): boolean {
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(max-width: 767px)').matches;
}
