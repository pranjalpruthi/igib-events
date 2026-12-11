import { motion } from 'motion/react'
import { Calendar, MapPin, Users, Video, Home, Mail, BookOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { HeroHeader } from '@/components/header'

const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } }
}

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
}

const menuItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Modules', href: '#modules', icon: BookOpen },
    { name: 'Schedule', href: '#schedule', icon: Calendar },
    { name: 'Contact', href: '#contact', icon: Mail },
]

const facts = [
    { icon: Calendar, title: 'Dates', value: 'Dec 14 - 31, 2026', color: 'text-cyan-500' },
    { icon: MapPin, title: 'Location', value: 'CSIR-IGIB, Delhi', color: 'text-blue-500' },
    { icon: Users, title: 'Format', value: 'In-person', color: 'text-indigo-500' },
    { icon: Video, title: 'Mode', value: 'Hands-on Training', color: 'text-teal-500' },
]

export function HeroSection2026Dec() {
    return (
        <>
            <HeroHeader
                menuItems={menuItems}
                rightContent={
                    <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="bg-white text-black border-2 border-white hover:bg-white/90 hover:text-black shadow-md shadow-white/20 hover:shadow-lg hover:shadow-white/30 transition-all dark:bg-white dark:text-black dark:hover:bg-white/90">
                        <a href="https://github.com/igibworks/skill-workshop-dec-2026" target="_blank" rel="noopener noreferrer">
                            <svg className="mr-2 size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                            <span>GitHub Repo</span>
                        </a>
                    </Button>
                }
            />
            <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
                <div className="absolute inset-0 z-0 bg-background" />
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-blue-500/20 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
                    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-5xl">
                        <motion.div variants={sectionVariants} className="flex justify-center gap-3 mb-6 flex-wrap">
                            <Badge variant="secondary" className="px-3 py-1 text-sm bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20">
                                Skill India Training Workshop
                            </Badge>
                            <Badge variant="secondary" className="px-3 py-1 text-sm bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20">
                                December 14 - 31, 2026
                            </Badge>
                        </motion.div>

                        <motion.h1 variants={sectionVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-300 pb-2">
                                Genomics and Molecular Technologies
                            </span>
                            <span className="block text-foreground text-2xl md:text-3xl lg:text-4xl font-bold">
                                Advanced Training Course for Industrial Applications
                            </span>
                        </motion.h1>

                        <motion.p variants={sectionVariants} className="text-xl md:text-2xl font-medium text-muted-foreground mb-10">
                            Hands-on Bioinformatics Workshop
                        </motion.p>

                        <motion.div variants={sectionVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                            {facts.map(({ icon: Icon, title, value, color }) => (
                                <div key={title} className="flex flex-col items-center p-4 rounded-2xl bg-background/40 backdrop-blur-md border border-muted-foreground/10 shadow-sm">
                                    <div className={`p-3 rounded-full bg-background border shadow-sm mb-3 ${color}`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
                                    <p className="font-semibold text-sm md:text-base text-foreground">{value}</p>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div variants={sectionVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button asChild size="lg" className="w-full sm:w-auto h-12 px-8 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white">
                                <a href="#schedule">View Schedule</a>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 rounded-full">
                                <a href="#contact">Contact Us</a>
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </>
    )
}
