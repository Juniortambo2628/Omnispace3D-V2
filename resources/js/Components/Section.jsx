export default function Section({ title, intro, children, className = '' }) {
    return (
        <section className={`mx-auto max-w-7xl px-4 py-16 sm:px-6 ${className}`}>
            {title && <h2 className="text-3xl font-bold text-teal">{title}</h2>}
            {intro && <p className="mt-3 max-w-3xl text-lg text-muted">{intro}</p>}
            <div className={title || intro ? 'mt-10' : ''}>{children}</div>
        </section>
    );
}
