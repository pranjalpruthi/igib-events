import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import MatrixText from '@/components/kokonutui/matrix-text'
import { cn } from '@/lib/utils'
import { modules, type Module } from './data'
import { ResourceButtons } from './resource-buttons'

function ModuleCard({ module, number }: { module: Module, number: number }) {
    return (
        <Card className="h-full w-full gap-0 py-0 flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-primary/15 bg-card/80 backdrop-blur-sm border-2 border-muted hover:border-primary/40 overflow-hidden group rounded-2xl">
            <div className={cn('h-2 w-full bg-gradient-to-r', module.color)} />
            <CardHeader className="p-5 pb-3">
                <div className="flex items-center gap-3">
                    <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-110', module.color)}>
                        <module.icon className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center justify-between gap-2">
                            <Badge variant="outline" className="border-primary/30 text-primary text-[10px]">Module {number}</Badge>
                            <span className="text-xs text-muted-foreground">{module.date}</span>
                        </div>
                        <CardTitle className="text-base md:text-lg leading-tight">{module.title}</CardTitle>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-5 pt-0">
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{module.description}</p>
                {module.topics.length > 1 && (
                    <div className="mb-4 flex flex-wrap gap-1.5">
                        {module.topics.map((topic) => (
                            <Badge key={topic} variant="secondary" className="text-[11px] bg-muted/60 text-muted-foreground">{topic}</Badge>
                        ))}
                    </div>
                )}
                <div className="mt-auto border-t pt-3">
                    <ResourceButtons resources={module.resources} />
                </div>
            </CardContent>
        </Card>
    )
}

export function ModulesSection2027Jan() {
    return (
        <section id="modules" className="py-12 md:py-16 scroll-mt-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <div className="text-center mb-10">
                    <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">{modules.length} Modules</Badge>
                    <MatrixText
                        text="Training Modules"
                        className="min-h-0 py-0 mb-2 text-2xl sm:text-3xl md:text-4xl font-bold"
                        initialDelay={400}
                        letterAnimationDuration={300}
                        letterInterval={50}
                    />
                    <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
                        From Linux basics to gene enrichment analysis
                    </p>
                </div>

                <div className="md:px-12">
                    <Carousel opts={{ align: 'start' }} className="w-full">
                        <CarouselContent className="-ml-4 pb-4 items-stretch">
                            {modules.map((module, index) => (
                                <CarouselItem key={module.title} className="pl-4 basis-[85%] md:basis-1/2 lg:basis-1/3 flex">
                                    <ModuleCard module={module} number={index + 1} />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden md:flex -left-12" />
                        <CarouselNext className="hidden md:flex -right-12" />
                    </Carousel>
                    <p className="text-center mt-2 text-sm text-muted-foreground md:hidden">← Swipe to explore modules →</p>
                </div>
            </div>
        </section>
    )
}
