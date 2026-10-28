import { PageHeader } from '../Components/Ui';

export default function Privacy() {
    return (
        <>
            <PageHeader title="Privacy" />
            <section className="mx-auto max-w-[1360px] px-4 pb-32 sm:px-10">
                <div className="prose prose-lg max-w-[760px] prose-headings:text-night prose-a:text-teal-ink">
                    {/* Have this reviewed against the Kenya Data Protection Act, 2019 before launch. */}
                    <p>OmniSpace 3D Events Ltd collects only what you submit through the contact form (name, organisation, email, phone and message) to respond to your enquiry. We do not sell or share it.</p>
                    <p>This site uses Google Analytics 4 to understand aggregate traffic, and Cloudflare Turnstile to block spam.</p>
                    <p>Questions or deletion requests: <a href="mailto:info@omnispace3d.com">info@omnispace3d.com</a>.</p>
                </div>
            </section>
        </>
    );
}
