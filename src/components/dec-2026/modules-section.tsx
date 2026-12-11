import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Clock, Github, Users } from 'lucide-react'

interface Module {
    label: string
    dates: string
    /** Leave `title` out to show the card as "To be updated". */
    title?: string
    description?: string
    topics?: string[]
    tools?: string[]
    instructors?: string
    githubLink?: string
}

const modules: Module[] = [
    {
        label: 'Setup',
        dates: '14 Dec',
        title: 'Setup and Environment Installation',
        description: 'Every participant leaves with a working environment, so that no session time is lost to installation later in the programme.',
        topics: ['Welcome and programme overview', 'Miniconda and conda environments', 'Installing and verifying the toolset'],
        tools: ['Miniconda', 'Bioconda', 'Bash'],
        instructors: 'Fabiha and Lab Team',
        githubLink: 'https://github.com/igibworks/skill-workshop-dec-2026/tree/main/14th_Setup_Installation',
    },
    { label: 'Module 1', dates: '15 - 17 Dec' },
    { label: 'Module 2', dates: '18 & 21 Dec' },
    { label: 'Module 3', dates: '22 - 23 Dec' },
    { label: 'Module 4', dates: '23 - 24 Dec' },
    { label: 'Module 5', dates: '28 Dec' },
]

export function ModulesSection2026Dec() {
    return (
        <section id="modules" className="pt-24 scroll-mt-12">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <div className="text-center">
                    <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">Training Modules</h2>
                    <p className="mt-4 text-lg text-muted-foreground">Module details will be added as they are finalised</p>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {modules.map((module) => (
                        <Card key={module.label} className="h-full border-cyan-500/20 hover:border-cyan-500/50 transition-colors">
                            <CardHeader>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <Badge variant="outline" className="border-cyan-500/30 text-cyan-700 dark:text-cyan-300">{module.label}</Badge>
                                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                        <Calendar className="size-4" />
                                        {module.dates}
                                    </span>
                                </div>
                                <CardTitle className="text-xl">{module.title ?? module.label}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col gap-5">
                                {!module.title && (
                                    <p className="flex items-center gap-2 text-muted-foreground">
                                        <Clock className="size-4" />
                                        To be updated
                                    </p>
                                )}
                                {module.description && <p className="text-sm text-muted-foreground">{module.description}</p>}
                                {module.topics && (
                                    <ul className="space-y-2 text-sm">
                                        {module.topics.map((topic) => (
                                            <li key={topic} className="flex items-start gap-2">
                                                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan-500" />
                                                {topic}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {module.tools && (
                                    <div className="flex flex-wrap gap-2">
                                        {module.tools.map((tool) => (
                                            <Badge key={tool} variant="secondary" className="font-mono">{tool}</Badge>
                                        ))}
                                    </div>
                                )}
                                {module.instructors && (
                                    <p className="flex items-center gap-2 text-sm">
                                        <Users className="size-4 text-cyan-600 dark:text-cyan-400" />
                                        {module.instructors}
                                    </p>
                                )}
                                {module.githubLink && (
                                    <Button asChild variant="outline" className="mt-auto w-full">
                                        <a href={module.githubLink} target="_blank" rel="noopener noreferrer">
                                            <Github className="mr-2 size-4" />
                                            Module Repository
                                        </a>
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
