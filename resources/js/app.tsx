// import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/app.css';

import { HeroUIProvider } from '@heroui/react';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Loader from './components/loader';
import { applyTheme, initializeTheme } from './hooks/use-appearance';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Set tema ke light
initializeTheme();
applyTheme('light');

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        // Render spinner dulu
        root.render(<Loader />);

        // Delay 1 detik sebelum render halaman utama
        setTimeout(() => {
            root.render(
                <HeroUIProvider>
                    <StrictMode>
                        <App {...props} />
                    </StrictMode>
                </HeroUIProvider>,
            );
        }, 1000); // 1000 ms = 1 detik
    },
    progress: {
        color: '#4B5563',
    },
});
