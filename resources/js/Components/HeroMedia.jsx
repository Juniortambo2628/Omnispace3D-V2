import { motion, useReducedMotion } from 'framer-motion';
import { embedUrl } from './VideoEmbed';

/**
 * Full-bleed hero: a muted, looping film when one is set (YouTube/Vimeo, never self-hosted,
 * Blueprint §5.5), always over a poster still so the first paint is never empty.
 * Reduced motion: still only.
 */
export default function HeroMedia({ poster, videoUrl, alt = '' }) {
    const reduce = useReducedMotion();
    const src = videoUrl && !reduce ? backgroundEmbed(videoUrl) : null;

    return (
        <div className="absolute inset-0 overflow-hidden bg-night" aria-hidden={alt ? undefined : true}>
            {poster && (
                <motion.img
                    src={poster}
                    alt={alt}
                    className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
                    initial={reduce ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
                />
            )}
            {src && (
                // Oversized so the player's letterbox and chrome sit outside the frame.
                <iframe
                    src={src}
                    title="Hero film"
                    tabIndex={-1}
                    allow="autoplay; encrypted-media"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
                />
            )}
            <div className="absolute inset-0 bg-night/40" />
        </div>
    );
}

function backgroundEmbed(url) {
    const base = embedUrl(url);
    if (!base) return null;
    if (base.includes('youtube')) {
        const id = base.split('/').pop();
        return `${base}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1&rel=0`;
    }
    return `${base}?background=1&autoplay=1&loop=1&muted=1`;
}
