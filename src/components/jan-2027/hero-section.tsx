import { Button } from '@/components/ui/button'
import { BookOpen, Calendar, ChevronRight, Clock, Home, Laptop, Mail, Users, Video } from 'lucide-react'
import { motion } from 'motion/react'
import { HeroHeader } from '@/components/header'
import { CreepyButton } from '@/components/ui/creepy-button'
import { DATA_REPO_URL, WORKSHOP_DATES, WORKSHOP_TIME } from './data'

const menuItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Modules', href: '#modules', icon: BookOpen },
    { name: 'Schedule', href: '#schedule', icon: Calendar },
    { name: 'Speakers', href: '#speakers', icon: Users },
    { name: 'Contact', href: '#contact', icon: Mail },
]

const facts = [
    { icon: Calendar, title: 'Dates', value: WORKSHOP_DATES },
    { icon: Video, title: 'Mode', value: 'Online' },
    { icon: Clock, title: 'Time', value: WORKSHOP_TIME },
]

export function HeroSection2027Jan() {
    const headerButtons = (
        <>
            <Button asChild size="sm" variant="outline" className="bg-white text-black border-2 border-white hover:bg-white/90 hover:text-black shadow-md shadow-white/20 transition-all dark:bg-white dark:text-black dark:hover:bg-white/90">
                <a href={DATA_REPO_URL} target="_blank" rel="noopener noreferrer">
                    <Laptop className="mr-2 size-4" />
                    <span>Data Repo</span>
                </a>
            </Button>
            <Button asChild size="sm" className="bg-[#5865F2] text-white hover:bg-[#5865F2]/90 shadow-md shadow-[#5865F2]/20 transition-all">
                <a href="https://discord.gg/bz2EKz9nG" target="_blank" rel="noopener noreferrer">
                    <svg className="mr-2 size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" /></svg>
                    <span>Discord</span>
                </a>
            </Button>
        </>
    )

    return (
        <>
            <HeroHeader menuItems={menuItems} rightContent={headerButtons} />
            <section className="relative pt-32 pb-12 md:py-20 lg:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-5xl px-4 text-center sm:px-6"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-background/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium">
                        <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                        <span>SKILL INDIA · BIOINFORMATICS · ONLINE</span>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                        ONE-WEEK BASIC BIOINFORMATICS{' '}
                        <span className="block text-primary mt-2" style={{ fontFamily: "'Pacifico', cursive" }}>
                            Skill Development Program
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
                        Organized by CSIR–Institute of Genomics & Integrative Biology (IGIB).
                        Supported by Skill India.
                    </p>

                    <div className="mt-6 md:mt-10 grid grid-cols-3 gap-2 sm:gap-4 max-w-3xl mx-auto">
                        {facts.map(({ icon: Icon, title, value }) => (
                            <div key={title} className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-xl border bg-card/80 backdrop-blur-sm p-3 sm:p-4 text-center sm:text-left">
                                <div className="flex size-8 sm:size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                    <Icon className="size-4 sm:size-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">{title}</p>
                                    <p className="text-xs sm:text-sm font-semibold leading-tight">{value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 md:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                        <CreepyButton
                            className="w-full sm:w-auto h-11 sm:h-12"
                            coverClassName="bg-amber-500 text-white font-bold px-6 sm:px-8 py-0 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                            onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            <span>View Schedule</span>
                            <ChevronRight className="ml-1 size-4 sm:size-5" />
                        </CreepyButton>
                        <Button asChild size="lg" variant="outline" className="h-11 sm:h-12 w-full sm:w-auto rounded-xl px-6 sm:px-8 text-sm sm:text-base font-semibold">
                            <a href="#modules">Explore Modules</a>
                        </Button>
                    </div>

                    <div className="mx-auto mt-10 max-w-4xl rounded-xl border bg-card/80 backdrop-blur-sm p-6 text-sm text-muted-foreground">
                        <p className="font-semibold text-foreground">Organized by:</p>
                        <p className="mt-1">Jitendra Lab of Bioinformatics and Big Data at</p>
                        <p>CSIR- Institute of Genomics and Integrative Biology (CSIR-IGIB)</p>
                        <p className="mt-4 border-t border-border/50 pt-4">
                            Funded by: <strong className="text-foreground">Skill India Project (IGIB)</strong>
                        </p>
                    </div>
                </motion.div>

                {/* Background Video */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute inset-0 bg-background/95 dark:bg-background/90" />
                    <video autoPlay loop muted playsInline preload="auto" className="size-full object-cover opacity-20 dark:opacity-15">
                        <source src="https://ik.imagekit.io/lrigu76hy/tailark/dna-video.mp4?updatedAt=1745736251477" type="video/mp4" />
                    </video>
                </div>
            </section>
        </>
    )
}
