import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { CalendarPlus, Check, Copy, Download } from 'lucide-react'
import { cn } from '@/lib/utils'
import { schedule, speakers, WORKSHOP_DATES, WORKSHOP_TIME, WORKSHOP_TITLE, WORKSHOP_URL, type Day, type Session, type Speaker } from './data'
import { ResourceButtons } from './resource-buttons'

// 10:00 AM - 4:00 PM IST in UTC, repeated daily for each day of the schedule.
const START = '20270104T043000Z'
const END = '20270104T103000Z'
const RECURRENCE = `RRULE:FREQ=DAILY;COUNT=${schedule.length}`

const googleCalendarUrl = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE',
    text: WORKSHOP_TITLE,
    dates: `${START}/${END}`,
    ctz: 'Asia/Kolkata',
    recur: RECURRENCE,
    location: 'Online',
    details: WORKSHOP_URL,
}).toString()

const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CSIR-IGIB//Bioinformatics Workshop//EN',
    'BEGIN:VEVENT',
    'UID:jan-2027@igib-events.vercel.app',
    'DTSTAMP:20261231T000000Z',
    `SUMMARY:${WORKSHOP_TITLE}`,
    `DTSTART:${START}`,
    `DTEND:${END}`,
    RECURRENCE,
    'LOCATION:Online',
    `URL:${WORKSHOP_URL}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
].join('\r\n')

const speakerName = (session: Session) => session.speaker ? speakers[session.speaker].name : 'Host'

const scheduleText = [
    `*${WORKSHOP_TITLE}*`,
    `${WORKSHOP_DATES}, ${WORKSHOP_TIME} IST, Online`,
    ...schedule.flatMap((day) => [
        '',
        `*${day.day} (${day.date}): ${day.title}*`,
        ...day.sessions.map((session, i) => `• Session ${i + 1}: ${session.title} - ${speakerName(session)}${session.quiz ? ' (+ quiz)' : ''}`),
    ]),
].join('\n')

function ScheduleCard({ day }: { day: Day }) {
    return (
        <div className="flex h-full w-full flex-col rounded-2xl border-2 border-muted bg-card overflow-hidden shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
            <div className={cn('h-1.5 w-full', day.color)} />
            <div className="relative border-b p-4 sm:p-6 sm:pb-4">
                <div className={cn('absolute inset-0 opacity-10', day.color)} />
                <div className="relative">
                    <div className="mb-2 flex items-center justify-between">
                        <Badge variant="outline" className="bg-background/50 border-foreground/10">{day.day}</Badge>
                        <Badge variant="secondary">{day.date}</Badge>
                    </div>
                    <h3 className="text-lg font-bold leading-tight">{day.title}</h3>
                </div>
            </div>

            <div className="flex-1 space-y-5 bg-muted/5 p-4 sm:p-5">
                {day.sessions.map((session, index) => {
                    const speaker: Speaker | undefined = session.speaker && speakers[session.speaker]
                    return (
                        <div key={session.title} className="border-l-2 border-primary/20 pl-4">
                            <div className="mb-1 flex items-center gap-2">
                                <span className="font-mono text-xs font-medium text-primary">Session {index + 1}</span>
                                {session.quiz && <Badge variant="secondary" className="h-4 px-1.5 py-0 text-[10px]">Quiz</Badge>}
                            </div>
                            <p className="text-sm font-medium leading-snug">{session.title}</p>
                            {session.topics && (
                                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                                    {session.topics.map((topic) => <li key={topic}>{topic}</li>)}
                                </ul>
                            )}
                            <div className="mt-2 flex items-center gap-2">
                                {speaker && (
                                    <Avatar className="size-6 border border-background shadow-sm">
                                        <AvatarImage src={speaker.image} alt="" />
                                        <AvatarFallback className="text-[9px]">{speaker.name.split(' ').map((n) => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                )}
                                <p className="text-xs font-medium text-muted-foreground">{speakerName(session)}</p>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="border-t p-4 sm:px-5">
                <ResourceButtons resources={day.resources} />
            </div>
        </div>
    )
}

function ScheduleActions() {
    const [copied, setCopied] = React.useState(false)

    const handleDownloadICS = () => {
        const url = URL.createObjectURL(new Blob([icsContent], { type: 'text/calendar;charset=utf-8' }))
        const link = document.createElement('a')
        link.href = url
        link.download = 'igib-bioinformatics-workshop-jan-2027.ics'
        link.click()
        URL.revokeObjectURL(url)
    }

    const handleCopy = async () => {
        await navigator.clipboard.writeText(scheduleText)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="sm" className="gap-2" asChild>
                <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                    <CalendarPlus className="size-4 text-blue-500" />
                    Add to Google Calendar
                </a>
            </Button>
            <Button variant="outline" size="sm" className="gap-2" onClick={handleDownloadICS}>
                <Download className="size-4 text-green-500" />
                Save to Calendar (.ics)
            </Button>
            <Button variant="outline" size="sm" className="gap-2" onClick={handleCopy}>
                {copied ? <Check className="size-4 text-green-600" /> : <Copy className="size-4 text-muted-foreground" />}
                {copied ? 'Copied Schedule' : 'Copy Full Schedule'}
            </Button>
        </div>
    )
}

export function ScheduleSection2027Jan() {
    return (
        <section id="schedule" className="py-12 md:py-16 scroll-mt-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <div className="mb-10 text-center">
                    <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">{WORKSHOP_DATES}</Badge>
                    <h2 className="text-2xl font-bold md:text-3xl">Training Schedule</h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Online • {WORKSHOP_TIME} IST daily • Two sessions a day
                    </p>
                    <ScheduleActions />
                </div>

                <div className="md:px-12">
                    <Carousel opts={{ align: 'start' }} className="w-full">
                        <CarouselContent className="-ml-4 pb-4 items-stretch">
                            {schedule.map((day) => (
                                <CarouselItem key={day.day} className="pl-4 basis-[85%] md:basis-1/2 lg:basis-1/3 flex">
                                    <ScheduleCard day={day} />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden md:flex -left-12" />
                        <CarouselNext className="hidden md:flex -right-12" />
                    </Carousel>
                    <p className="text-center mt-2 text-sm text-muted-foreground md:hidden">← Swipe to see full schedule →</p>
                </div>
            </div>
        </section>
    )
}
