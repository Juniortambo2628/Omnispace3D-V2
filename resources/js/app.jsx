import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import Site from './Layouts/Site';

createInertiaApp({
    // <title> is server-rendered from SiteController meta; keep it as-is client-side.
    title: (title) => title,
    // Lazy per-page chunks keep the first load light on mobile data.
    resolve: async (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx');
        const page = await pages[`./Pages/${name}.jsx`]();
        page.default.layout ??= (p) => <Site>{p}</Site>;
        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    // The gem loader in Layouts/Site replaces Inertia's progress bar.
    progress: false,
});

// Scroll to top on page visits (the layout persists between pages).
router.on('navigate', () => window.scrollTo({ top: 0 }));
