import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PageHeader, img } from '../../Components/Ui';
import VideoEmbed from '../../Components/VideoEmbed';

/** The proof engine, layer two: the archive, browsable by type of work (§6.3). */
export default function Gallery({ items, categories }) {
    const [cat, setCat] = useState(null);
    const [open, setOpen] = useState(null); // index into `shown` for the lightbox
    const shown = cat ? items.filter((i) => i.category === cat) : items;

    useEffect(() => {
        if (open === null) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setOpen(null);
            if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % shown.length);
            if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + shown.length) % shown.length);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, shown.length]);

    const current = open !== null ? shown[open] : null;

    return (
        <>
            <PageHeader badge="Gallery" title="Real events. Credited photography." lead="Browse by type of work — every image is from an OmniSpace 3D build." />

            <div className="sticky top-[84px] z-30 border-y border-teal-light bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-[1360px] gap-2 overflow-x-auto px-4 py-4 sm:px-10" role="group" aria-label="Filter by type of work">
                    {[[null, 'All'], ...Object.entries(categories)].map(([key, label]) => (
                        <button key={label} onClick={() => setCat(key)} aria-pressed={cat === key}
                            className={`min-h-11 shrink-0 rounded-full border px-5 text-[15px] transition ${cat === key ? 'border-teal-ink bg-teal-ink text-white' : 'border-night/15 hover:border-teal hover:text-teal-ink'}`}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <section className="mx-auto max-w-[1360px] px-4 pb-32 pt-12 sm:px-10">
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                    {shown.map((item, i) => (
                        <figure key={item.id} className="mb-4 break-inside-avoid">
                            {item.video_url ? <VideoEmbed url={item.video_url} title={item.caption} /> : (
                                <button onClick={() => setOpen(i)} className="group block w-full overflow-hidden bg-night" aria-label={`Open ${item.caption}`}>
                                    <img src={img(item.image)} alt={item.caption} loading="lazy" className="w-full transition duration-700 group-hover:scale-[1.03] group-hover:opacity-90" />
                                </button>
                            )}
                            <figcaption className="mt-2 text-xs text-muted">{item.caption}{item.event && ` — ${item.event}`} · Photo: {item.photographer_credit}</figcaption>
                        </figure>
                    ))}
                </div>
                {shown.length === 0 && <p className="py-20 text-center text-lg text-muted">Photographs for this category are on their way.</p>}
            </section>

            <AnimatePresence>
                {current && (
                    <motion.div role="dialog" aria-modal="true" aria-label={current.caption}
                        className="fixed inset-0 z-[70] flex flex-col bg-night/95 p-4 sm:p-10"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
                        <div className="flex justify-end">
                            <button onClick={() => setOpen(null)} className="flex h-11 w-11 items-center justify-center text-white" aria-label="Close">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                            </button>
                        </div>
                        <motion.img key={current.id} src={img(current.image)} alt={current.caption}
                            className="mx-auto min-h-0 flex-1 object-contain" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
                            onClick={(e) => e.stopPropagation()} />
                        <p className="mt-4 text-center text-sm text-white/70">{current.caption}{current.event && ` — ${current.event}`} · Photo: {current.photographer_credit} · {open + 1}/{shown.length}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
