/** YouTube/Vimeo only — never self-hosted (Blueprint §5.5). */
export function embedUrl(url) {
    const yt = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
    const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
    return null;
}

export default function VideoEmbed({ url, title = 'Event film' }) {
    const src = embedUrl(url);
    if (!src) return null;
    return (
        <div className="aspect-video w-full">
            <iframe src={src} title={title} className="h-full w-full" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div>
    );
}
