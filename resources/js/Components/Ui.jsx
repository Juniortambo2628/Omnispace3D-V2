import { Reveal } from './Motion';

/*
 * Shared building blocks from the design system board (canvas "System" artboard):
 * section badge, page header, contained section, image zone. One place for spacing and type scale.
 */

export const img = (path) => (path ? `/storage/${path}` : null);

export function Badge({ children, tone = 'teal', className = '' }) {
    const tones = { teal: 'bg-teal-ink text-white', white: 'bg-white text-teal-ink' };
    return <p className={`mb-5 inline-block px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${tones[tone]} ${className}`}>{children}</p>;
}

/** Inner-page title block: badge, display headline, optional lead and right-hand slot. */
export function PageHeader({ badge, title, lead, aside, dark = false }) {
    return (
        <header className={dark ? 'bg-night text-white' : ''}>
            <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-10 px-4 pb-16 pt-16 sm:px-10 sm:pt-20">
                <Reveal className="min-w-0 max-w-[980px]">
                    {badge && <Badge>{badge}</Badge>}
                    <h1 className={`text-[clamp(44px,6vw,92px)] font-bold leading-[0.98] tracking-[-0.03em] ${dark ? '' : 'text-night'}`}>{title}</h1>
                    {lead && <p className={`mt-7 max-w-[720px] text-[21px] leading-[1.55] ${dark ? 'text-white/80' : ''}`}>{lead}</p>}
                </Reveal>
                {aside}
            </div>
        </header>
    );
}

export function Section({ children, className = '', inner = '' }) {
    return (
        <section className={className}>
            <div className={`mx-auto max-w-[1360px] px-4 py-28 sm:px-10 ${inner}`}>{children}</div>
        </section>
    );
}

export function H2({ children, className = '' }) {
    return <h2 className={`text-[clamp(36px,4.2vw,60px)] font-bold leading-[1.03] tracking-[-0.025em] ${className}`}>{children}</h2>;
}

/** Labelled image zone (teal frame, never a grey box) for photography still to come. */
export function ImageZone({ label, dark = false, className = '' }) {
    return (
        <div className={`flex items-center justify-center border-2 p-7 text-center ${dark ? 'border-teal-accent bg-night' : 'border-teal bg-teal-light'} ${className}`}>
            <p className={`text-[15px] leading-normal ${dark ? 'text-teal-light' : 'text-teal-dark'}`}>[ {label} ]</p>
        </div>
    );
}

/** Photo card used by Work, Services and related-work rows. */
/** Branded stand-in for a case photo still to come — reads as intentional, never as a broken image. */
export function PhotoPending({ large = false }) {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-teal-light to-white text-center">
            <img src="/brand/icon.svg" alt="" className={`${large ? 'h-20' : 'h-12'} w-auto opacity-80`} />
            <p className={`${large ? 'text-base' : 'text-sm'} font-medium text-teal-dark`}>Photography to follow</p>
        </div>
    );
}

/** Marks unpublished cases in preview, so a client demo never mistakes a draft for live work. */
export function DraftTag({ className = '' }) {
    return <span className={`inline-block rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-amber-900 ${className}`}>Draft</span>;
}

export function CaseCard({ item, Wrapper }) {
    const W = Wrapper;
    return (
        <W href={`/work/${item.slug}`} className="group flex flex-col gap-4 text-night">
            <div className="relative aspect-[4/3] overflow-hidden bg-night">
                {item.is_draft && <DraftTag className="absolute left-3 top-3 z-10" />}
                {item.hero_image ? <img src={img(item.hero_image)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <PhotoPending />}
            </div>
            <p className="text-sm text-muted">{[item.client, item.year].filter(Boolean).join(' · ')}</p>
            <h3 className="text-[24px] font-bold leading-[1.2] group-hover:text-teal-ink">{item.event ?? item.title}</h3>
        </W>
    );
}
