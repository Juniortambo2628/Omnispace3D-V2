import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/*
 * Motion primitives for the design pass (canvas "Motion spec" note).
 * Every one of them degrades to static content under prefers-reduced-motion.
 */

/** Fade + rise once when the block scrolls into view. */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }) {
    const reduce = useReducedMotion();
    const Tag = motion[as];
    if (reduce) return <Tag className={className}>{children}</Tag>;
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </Tag>
    );
}

/**
 * Counts a stat up once on enter. Keeps any prefix/suffix ("10,000+", "50m", "~600")
 * and leaves non-numeric values ("Sole", "[ — ]") untouched.
 */
export function CountUp({ value, className = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
    const reduce = useReducedMotion();
    const match = String(value).match(/^(\D*)([\d,]+)(.*)$/);
    const target = match ? Number(match[2].replace(/,/g, '')) : null;
    // Years read as labels, not quantities; don't count "2018" up from zero.
    const animateIt = target !== null && !reduce && !(target >= 1900 && target <= 2100 && !match[2].includes(','));
    const [shown, setShown] = useState(animateIt ? 0 : target);

    useEffect(() => {
        if (!inView || !animateIt) return;
        const controls = animate(0, target, {
            duration: 1.6,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setShown(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, animateIt, target]);

    if (!match) return <span className={className}>{value}</span>;
    const formatted = match[2].includes(',') ? shown.toLocaleString('en-US') : String(shown);
    // The real figure is always in the text (for crawlers and screen readers); the
    // counting digits are presentation only.
    return (
        <span ref={ref} className={className}>
            <span className="sr-only">{value}</span>
            <span aria-hidden="true">{match[1]}{formatted}{match[3]}</span>
        </span>
    );
}

/** Background image that drifts slower than the page (speed < 1 = slower). */
export function ParallaxImage({ src, alt = '', speed = 0.6, className = '', imgClassName = '' }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const range = (1 - speed) * 30; // percent of travel
    const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);

    return (
        <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
            <motion.img
                src={src}
                alt={alt}
                loading="lazy"
                style={reduce ? undefined : { y, scale: 1 + range / 50 }}
                className={`h-full w-full object-cover ${imgClassName}`}
            />
        </div>
    );
}

/** The faceted gem, each facet pulsing in turn: page-transition loader. */
const FACETS = [
    ['0.3,161 279,0 64,340', 0.3], ['0.3,161 64,340 0.3,483', 0.5], ['64,340 279,644 0.3,483', 0.8],
    ['64,340 376,506 279,644', 0.7], ['376,506 557.7,483 279,644', 0.6], ['466,240 557.7,483 376,506', 0.65],
    ['466,240 557.7,161 557.7,483', 1], ['557.7,161 466,240 279,0', 0.85], ['64,340 279,0 466,240', 0.6],
    ['64,340 466,240 376,506', 0.9],
];

export function GemLoader({ size = 48, color = '#0A9696', label = 'Loading' }) {
    return (
        <svg viewBox="0 0 558 644" width={size} role="img" aria-label={label} className="gem-loader">
            <g fill={color}>
                {FACETS.map(([points, opacity], i) => (
                    <polygon key={points} points={points} fillOpacity={opacity} style={{ animationDelay: `${i * 0.16}s` }} />
                ))}
            </g>
        </svg>
    );
}
