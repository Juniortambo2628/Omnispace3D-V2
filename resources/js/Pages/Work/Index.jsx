import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { CaseCard, PageHeader } from '../../Components/Ui';
import { Arrow } from '../../Layouts/Site';

function Chip({ active, onClick, children }) {
    return (
        <button onClick={onClick} aria-pressed={active}
            className={`min-h-11 rounded-full border px-5 text-[15px] transition ${active ? 'border-teal-ink bg-teal-ink text-white' : 'border-night/15 text-ink hover:border-teal hover:text-teal-ink'}`}>
            {children}
        </button>
    );
}

/** The proof engine, layer one: the case library, filterable by sector and service (§6.3). */
export default function WorkIndex({ cases, sectors, services }) {
    const [sector, setSector] = useState(null);
    const [service, setService] = useState(null);
    const shown = useMemo(() => cases.filter((c) =>
        (!sector || c.sectors.some((s) => s.slug === sector)) &&
        (!service || c.services.some((s) => s.slug === service))), [cases, sector, service]);

    return (
        <>
            <PageHeader badge="Work" title="Judge us by the rooms we’ve built."
                aside={(
                    <Link href="/work/gallery" className="inline-flex items-center gap-3 text-[17px] font-semibold text-teal-ink hover:text-teal-dark">
                        Browse the photo &amp; video gallery <Arrow />
                    </Link>
                )} />

            <div className="sticky top-[84px] z-30 border-y border-teal-light bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-4 sm:px-10">
                    <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by sector">
                        <Chip active={!sector} onClick={() => setSector(null)}>All sectors</Chip>
                        {sectors.map((s) => <Chip key={s.slug} active={sector === s.slug} onClick={() => setSector(s.slug)}>{s.name}</Chip>)}
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by service">
                        <Chip active={!service} onClick={() => setService(null)}>All services</Chip>
                        {services.map((s) => <Chip key={s.slug} active={service === s.slug} onClick={() => setService(s.slug)}>{s.name}</Chip>)}
                    </div>
                </div>
            </div>

            <section className="mx-auto max-w-[1360px] px-4 pb-32 pt-14 sm:px-10">
                <p className="mb-8 text-sm text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? 'case' : 'cases'}</p>
                <motion.div layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                        {shown.map((c) => (
                            <motion.div key={c.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
                                <CaseCard item={c} Wrapper={Link} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
                {shown.length === 0 && <p className="py-20 text-center text-lg text-muted">No cases match both filters yet.</p>}
            </section>
        </>
    );
}
