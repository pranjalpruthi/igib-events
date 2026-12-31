import { createFileRoute } from '@tanstack/react-router'
import { HeroSection2027Jan } from '@/components/jan-2027/hero-section'
import { ModulesSection2027Jan } from '@/components/jan-2027/modules-section'
import { ScheduleSection2027Jan } from '@/components/jan-2027/schedule-section'
import { SpeakersSection2027Jan } from '@/components/jan-2027/speakers-section'
import { DATA_REPO_URL } from '@/components/jan-2027/data'
import { ContactSection, Footer } from '@/components/contact-section'
import { MobileDock } from '@/components/mobile-dock'

const resources = [
    { title: 'View Full Schedule', subtitle: 'January 4 - 8, 2027', href: '#schedule' },
    { title: 'Data Repository', subtitle: 'Workshop data on Google Drive', href: DATA_REPO_URL },
    { title: 'February 2026 Workshop', subtitle: 'Slides and notebooks from the previous edition', href: '/events/feb-2026' },
    { title: 'Sandbox.bio', subtitle: 'Interactive browser-based tutorials', href: 'https://sandbox.bio' },
]

export const Route = createFileRoute('/events/jan-2027')({
    component: Jan2027Workshop,
})

function Jan2027Workshop() {
    return (
        <div className="min-h-screen w-full relative overflow-x-hidden">
            <HeroSection2027Jan />

            {/* Content Sections with Background */}
            <div className="relative bg-[#f8fafc] dark:bg-slate-950/50 [--grid-color:#e2e8f0] dark:[--grid-color:#1e293b]">
                {/* Bottom Fade Grid Background */}
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, var(--grid-color) 1px, transparent 1px),
                            linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px)
                        `,
                        backgroundSize: "20px 30px",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%)",
                        maskImage:
                            "radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%)",
                    }}
                />

                <div className="relative z-10">
                    <ModulesSection2027Jan />
                    <ScheduleSection2027Jan />
                    <SpeakersSection2027Jan />
                    <ContactSection fundingSource="Skill India Project (IGIB)" resources={resources} addressLabel="Address" />
                    <Footer />
                </div>
            </div>

            <MobileDock />
        </div>
    )
}
