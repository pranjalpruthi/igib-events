import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, CalendarPlus } from 'lucide-react'

interface DaySchedule {
    date: string
    /** Leave `title` out to show the day as "To be updated". */
    title?: string
    instructors?: string
    topics?: string[]
}

const scheduleData: DaySchedule[] = [
    {
        date: 'Monday, 14 December',
        title: 'Setup and Environment Installation',
        instructors: 'Fabiha and Lab Team',
        topics: [
            'Welcome and programme overview',
            'Laptop and account checks; access to the Linux interface',
            'Miniconda installation: download, make executable, run the installer, activate in the current session',
            'Creating a conda environment, adding the bioconda channel, installing the first tools',
            'Installing and verifying the toolset, with a troubleshooting clinic for failed installs',
        ],
    },
    { date: 'Tuesday, 15 December' },
    { date: 'Wednesday, 16 December' },
    { date: 'Thursday, 17 December' },
    { date: 'Friday, 18 December' },
    { date: 'Monday, 21 December' },
    { date: 'Tuesday, 22 December' },
    { date: 'Wednesday, 23 December' },
    { date: 'Thursday, 24 December' },
    { date: 'Monday, 28 December' },
]

// One repeating event, 9:30 AM - 5:00 PM IST, on the training days only (no weekends or 25 December).
// Keep the day numbers and COUNT in step with scheduleData.
const googleCalendarUrl = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Genomics and Molecular Technologies - Hands-on Bioinformatics Workshop',
    dates: '20261214T093000/20261214T170000',
    ctz: 'Asia/Kolkata',
    recur: 'RRULE:FREQ=MONTHLY;BYMONTHDAY=14,15,16,17,18,21,22,23,24,28;COUNT=10',
    details: 'Skill India Training Workshop\nhttps://igib-events.vercel.app/events/dec-2026',
    location: 'CSIR-IGIB, Delhi',
}).toString()

function DayHeading({ day }: { day: DaySchedule }) {
    return (
        <div className="flex items-center gap-4 text-left">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Calendar className="size-5" />
            </div>
            <div>
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">{day.date}</p>
                {day.title
                    ? <p className="mt-1 text-lg font-semibold">{day.title}</p>
                    : <p className="mt-1 text-muted-foreground">To be updated</p>}
            </div>
        </div>
    )
}

export function ScheduleSection2026Dec() {
    return (
        <section id="schedule" className="py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <div className="text-center">
                    <Badge className="mb-3 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20">Dec 14 - 31, 2026</Badge>
                    <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">Training Schedule</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Hands-on training in genomics, molecular technologies and bioinformatics
                    </p>
                    <Button variant="outline" size="sm" className="gap-2 mt-4" asChild>
                        <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                            <CalendarPlus className="size-4 text-cyan-500" />
                            <span>Add to Google Calendar</span>
                        </a>
                    </Button>
                </div>

                <Accordion type="single" collapsible defaultValue={scheduleData[0].date} className="mt-12 space-y-4">
                    {scheduleData.map((day) => day.title ? (
                        <AccordionItem key={day.date} value={day.date} className="rounded-2xl border bg-card px-6 shadow-sm last:border-b">
                            <AccordionTrigger className="hover:no-underline py-6">
                                <DayHeading day={day} />
                            </AccordionTrigger>
                            <AccordionContent className="pb-6 text-base">
                                {day.instructors && <p><strong>Led by:</strong> {day.instructors}</p>}
                                <ul className="mt-4 space-y-2">
                                    {day.topics?.map((topic) => (
                                        <li key={topic} className="flex items-start gap-3 text-muted-foreground">
                                            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan-500" />
                                            {topic}
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ) : (
                        <div key={day.date} className="rounded-2xl border bg-card px-6 py-4 shadow-sm">
                            <DayHeading day={day} />
                        </div>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
