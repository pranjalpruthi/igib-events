import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { BookOpen, Github, Globe, GraduationCap, Linkedin, Mail, Twitter } from 'lucide-react'
import { speakers, type Speaker } from './data'

const linkTypes = [
    { key: 'website', label: 'Website', icon: Globe },
    { key: 'scholar', label: 'Google Scholar', icon: GraduationCap },
    { key: 'researchgate', label: 'ResearchGate', icon: BookOpen },
    { key: 'github', label: 'GitHub', icon: Github },
    { key: 'twitter', label: 'X', icon: Twitter },
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
    { key: 'email', label: 'Email', icon: Mail },
] as const

function SpeakerCard({ speaker }: { speaker: Speaker }) {
    return (
        <Card className="h-full border-2 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
            <CardContent className="flex h-full flex-col items-center px-6 text-center">
                <Avatar className="mb-4 size-24 border-4 border-background shadow-xl">
                    <AvatarImage src={speaker.image} alt={speaker.name} />
                    <AvatarFallback className="text-2xl">{speaker.name.split(' ').map((n) => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-bold">{speaker.name}</h3>
                <p className="mb-3 text-xs text-muted-foreground">{speaker.role ?? 'Instructor'}</p>
                <p className="mb-3 text-sm font-medium text-primary">{speaker.session}</p>
                {speaker.bio && <p className="text-xs text-muted-foreground">{speaker.bio}</p>}
                {speaker.links && (
                    <div className="mt-auto flex w-full flex-wrap justify-center gap-2 pt-4">
                        {linkTypes.map(({ key, label, icon: Icon }) => {
                            const href = speaker.links?.[key]
                            return href && (
                                <Button key={key} size="icon" variant="ghost" className="size-8 rounded-full text-muted-foreground hover:text-primary" asChild>
                                    <a
                                        href={key === 'email' ? `mailto:${href}` : href}
                                        target={key === 'email' ? undefined : '_blank'}
                                        rel="noopener noreferrer"
                                        aria-label={`${speaker.name}: ${label}`}
                                    >
                                        <Icon className="size-4" />
                                    </a>
                                </Button>
                            )
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export function SpeakersSection2027Jan() {
    return (
        <section id="speakers" className="py-12 md:py-16 scroll-mt-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <div className="mb-10 text-center">
                    <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">Training Team</Badge>
                    <h2 className="text-2xl font-bold md:text-3xl">Instructors</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Meet the researchers leading the training sessions</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Object.values(speakers).map((speaker) => <SpeakerCard key={speaker.name} speaker={speaker} />)}
                </div>
            </div>
        </section>
    )
}
