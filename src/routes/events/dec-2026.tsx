import { createFileRoute } from '@tanstack/react-router'
import { HeroSection2026Dec } from '@/components/dec-2026/hero-section'
import { ModulesSection2026Dec } from '@/components/dec-2026/modules-section'
import { ScheduleSection2026Dec } from '@/components/dec-2026/schedule-section'
import { ContactSection, Footer } from '@/components/contact-section'
import { MobileDock } from '@/components/mobile-dock'

const resources = [
    { title: 'View Full Schedule', subtitle: 'December 14 - 31, 2026', href: '#schedule' },
    { title: 'GitHub Repositories', subtitle: 'Code and materials from BioinformaticsOnLine', href: 'https://github.com/BioinformaticsOnLine' },
]

export const Route = createFileRoute('/events/dec-2026')({
    component: Dec2026Workshop,
})

function Dec2026Workshop() {
    return (
        <div className="min-h-screen w-full relative overflow-x-hidden">
            <HeroSection2026Dec />
            <div className="bg-[#f8fafc] dark:bg-slate-950/50">
                <ModulesSection2026Dec />
                <ScheduleSection2026Dec />
                <ContactSection fundingSource="Skill India Project (IGIB)" resources={resources} />
                <Footer />
            </div>
            <MobileDock />
        </div>
    )
}
