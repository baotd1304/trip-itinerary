import { createInertiaApp } from '@inertiajs/vue3';
import { initializeTheme } from '@/composables/useAppearance';
import AppLayout from '@/layouts/AppLayout.vue';
import ClientLayout from '@/layouts/client/ClientLayout.vue';
import ClientSimpleLayout from '@/layouts/client/ClientSimpleLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SettingsLayout from '@/layouts/settings/Layout.vue';
import { initializeFlashToast } from '@/lib/flashToast';
import { createApp, h } from 'vue'
import { vCan } from './directives/can'
import 'vue-sonner/style.css';
import { i18n } from './i18n';
import 'flag-icons/css/flag-icons.min.css';

const appName = import.meta.env.VITE_APP_NAME || 'Trip Iti';

/** Các page dùng ClientLayout (public site) */
const CLIENT_PAGES = ['Home', 'About', 'Contact', 'Pricing', 'Faq'];

/** Các page dùng ClientSimpleLayout (trang lỗi, cảm ơn, form đơn lẻ) */
const CLIENT_SIMPLE_PAGES = ['Thanks', 'NotFound', 'Maintenance'];

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'Welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];

            // ⬇️ nhóm client
            case CLIENT_SIMPLE_PAGES.includes(name):
            case name.startsWith('client/simple/'):
                return ClientSimpleLayout;

            case CLIENT_PAGES.includes(name):
            case name.startsWith('home/'):
            case name.startsWith('client/'):
                return ClientLayout;
            
            default:
                return AppLayout;
        }
    },
    progress: {
        color: '#4B5563',
    },

    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) })
            .use(plugin)
            .use(i18n)

        // Đăng ký directive toàn cục
        app.directive('can', vCan)

        // (Optional) Đăng ký như global property để dùng trong template
        app.config.globalProperties.$can = vCan.check
        app.config.globalProperties.$cannot = (value: any) => !vCan.check(value)

        app.mount(el!)
    },
});

// This will set light / dark mode on page load...
initializeTheme();

// This will listen for flash toast data from the server...
initializeFlashToast();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch((error) => {
            console.error('Unable to register the PWA service worker.', error);
        });
    });
}

const showOfflineStatus = (offline: boolean) => {
    let banner = document.querySelector<HTMLDivElement>('#trip-iti-offline-banner');

    if (!offline) {
        banner?.remove();
        return;
    }

    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'trip-iti-offline-banner';
        banner.setAttribute('role', 'status');
        banner.className = 'fixed inset-x-0 bottom-4 z-[100] mx-auto w-fit max-w-[calc(100%-2rem)] rounded-lg bg-neutral-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-neutral-100 dark:text-neutral-900';
        document.body.appendChild(banner);
    }

    banner.textContent = i18n.global.t('clientLayout.offlineBanner');
};

window.addEventListener('offline', () => showOfflineStatus(true));
window.addEventListener('online', () => showOfflineStatus(false));

document.addEventListener('submit', (event) => {
    if (!navigator.onLine) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showOfflineStatus(true);
    }
}, true);

showOfflineStatus(!navigator.onLine);
