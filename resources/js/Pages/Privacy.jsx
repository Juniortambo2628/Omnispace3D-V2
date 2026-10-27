import Section from '../Components/Section';

export default function Privacy() {
    return (
        <Section title="Privacy">
            <div className="prose max-w-3xl">
                <p>OmniSpace 3D Events Ltd collects only what you submit through the contact form (name, organisation, email, phone, message) to respond to your enquiry. We do not sell or share it.</p>
                <p>This site uses Google Analytics 4 to understand aggregate traffic, and Cloudflare Turnstile to block spam.</p>
                <p>Questions or deletion requests: info@omnispace3d.com.</p>
                {/* Have this reviewed against the Kenya Data Protection Act, 2019 before launch. */}
            </div>
        </Section>
    );
}
