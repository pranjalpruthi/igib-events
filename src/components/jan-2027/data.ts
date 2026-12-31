import { BarChart3, Bug, Cpu, Dna, GitCompare, Microscope, Terminal } from 'lucide-react'

export const WORKSHOP_TITLE = 'One-Week Basic Bioinformatics Skill Development Program'
export const WORKSHOP_DATES = 'Jan 4-8, 2027'
export const WORKSHOP_TIME = '10:00 AM – 4:00 PM'
export const DATA_REPO_URL = 'https://drive.google.com/drive/folders/1CG224gb57_qzC2haj6GPhRjb0a4lke6y?usp=drive_link'
export const WORKSHOP_URL = 'https://igib-events.vercel.app/events/jan-2027'

export interface Resources {
    /** Leave a link out until the material is ready; its button only appears once it is set. */
    colab?: string
    slides?: string
}

export interface Speaker {
    name: string
    role?: string
    session: string
    bio?: string
    image?: string
    links?: Partial<Record<'website' | 'scholar' | 'researchgate' | 'github' | 'twitter' | 'linkedin' | 'email', string>>
}

export const speakers = {
    shreya: {
        name: 'Shreya',
        role: 'PhD Researcher',
        session: 'Linux Fundamentals, Bash Scripting',
    },
    mukul: {
        name: 'Mukul Verma',
        role: 'PhD Scholar',
        session: 'NGS & Quality Control, Genome Assembly',
        bio: 'PhD Scholar at Jitendra Lab, IGIB. Specializing in NGS Data Quality Control and Genome Assembly.',
        image: '/assests/people/mukul.webp',
        links: {
            linkedin: 'https://www.linkedin.com/in/mukul-verma-080910252/',
            email: 'mukulverma4321@gmail.com',
            twitter: 'https://x.com/MukulVerm59526',
        },
    },
    anwesha: {
        name: 'Anwesha De',
        role: 'PhD Scholar',
        session: 'Genome Annotation, Variant Calling, AMR',
        bio: 'PhD Scholar at Jitendra Lab, IGIB. Focusing on Antimicrobial Resistance and Genomics.',
        image: '/assests/people/anwesha.webp',
        links: {
            email: 'anwesha.de@csir.res.in',
            linkedin: 'https://www.linkedin.com/in/anwesha-de-6980741bb/',
            github: 'https://github.com/anweshagenomics',
            twitter: 'https://x.com/AnweshaDe5',
        },
    },
    ajay: {
        name: 'Ajay Bhatia',
        role: 'PhD Scholar',
        session: 'Gene Enrichment Analysis',
        bio: 'PhD Student at Jitendra lab, IGIB. Genome Informatics and Structural Biology Research Area.',
        image: '/assests/people/ajay.webp',
        links: {
            researchgate: 'https://www.researchgate.net/profile/Ajay-Bhatia-5',
        },
    },
} satisfies Record<string, Speaker>

export interface Session {
    title: string
    /** Leave out for sessions run by the host. */
    speaker?: keyof typeof speakers
    topics?: string[]
    quiz?: boolean
}

export interface Day {
    day: string
    date: string
    title: string
    color: string
    sessions: Session[]
    resources?: Resources
}

export const schedule: Day[] = [
    {
        day: 'Day 1',
        date: 'Jan 4',
        title: 'Introduction, Setup & Linux Fundamentals',
        color: 'bg-blue-500',
        sessions: [
            {
                title: 'Introduction and Setup',
                topics: ['Setting up Colab notebooks and sharing the data repository', 'Basic introduction to Linux and historical overview'],
            },
            {
                title: 'Sequencing and Linux Fundamentals',
                speaker: 'shreya',
                topics: [
                    'Navigation commands (cd, ls, pwd), paths and location',
                    'Creating and managing files and directories',
                    'Flags and file extensions',
                    'Copying, moving and renaming files',
                    'Viewing and editing file contents',
                    'Wildcards and output redirection',
                ],
            },
        ],
    },
    {
        day: 'Day 2',
        date: 'Jan 5',
        title: 'Linux Fundamentals & Bash Automation',
        color: 'bg-purple-500',
        sessions: [
            {
                title: 'Linux Fundamentals and Introduction to Bash',
                speaker: 'shreya',
                topics: [
                    'Counting words, lines and characters',
                    'Command chaining',
                    'Basic terminology: Bash, shell, script, Go',
                    'Variables, quoting and arguments',
                    'Shell and Bash scripting: shebang, echo, print, conditionals',
                ],
            },
            {
                title: 'Bash Scripting',
                speaker: 'shreya',
                topics: ['Script structure explained using an actual script', 'File formats: FASTA, FASTQ, BAM and SAM'],
                quiz: true,
            },
        ],
    },
    {
        day: 'Day 3',
        date: 'Jan 6',
        title: 'NGS Technologies, QC & Genome Assembly',
        color: 'bg-green-500',
        sessions: [
            { title: 'NGS Technologies, Quality Control and Trimming', speaker: 'mukul' },
            { title: 'Genome Assembly', speaker: 'mukul', quiz: true },
        ],
    },
    {
        day: 'Day 4',
        date: 'Jan 7',
        title: 'Genome Annotation & Variant Calling',
        color: 'bg-indigo-500',
        sessions: [
            { title: 'Genome Annotation', speaker: 'anwesha' },
            { title: 'Variant Calling', speaker: 'anwesha', quiz: true },
        ],
    },
    {
        day: 'Day 5',
        date: 'Jan 8',
        title: 'Antimicrobial Resistance & Gene Enrichment',
        color: 'bg-rose-500',
        sessions: [
            {
                title: 'Resistome Profiling & Antimicrobial Resistance Analysis',
                speaker: 'anwesha',
                topics: [
                    'Genomic insights into antimicrobial resistance',
                    'AMR databases (CARD, ResFinder, ARG-ANNOT)',
                    'Tools for AMR detection and data interpretation',
                ],
                quiz: true,
            },
            { title: 'Gene Enrichment Analysis', speaker: 'ajay', quiz: true },
        ],
    },
]

export interface Module {
    title: string
    icon: React.ElementType
    date: string
    description: string
    topics: string[]
    color: string
    resources?: Resources
}

export const modules: Module[] = [
    {
        title: 'Sequencing & Linux Fundamentals',
        icon: Terminal,
        date: 'Jan 4-5',
        description: 'Find your way around the Linux command line and work confidently with files and directories.',
        topics: ['Navigation & paths', 'Managing files', 'Wildcards', 'Output redirection', 'Command chaining'],
        color: 'from-blue-500 to-cyan-500',
    },
    {
        title: 'Bash & Workflow Automation',
        icon: Cpu,
        date: 'Jan 5',
        description: 'Turn individual commands into scripts, and get to know the common sequencing file formats.',
        topics: ['Variables & quoting', 'Arguments', 'Conditionals', 'Script structure', 'FASTA, FASTQ, BAM, SAM'],
        color: 'from-purple-500 to-pink-500',
    },
    {
        title: 'NGS Technologies & QC',
        icon: Microscope,
        date: 'Jan 6',
        description: 'Learn how sequencing data is generated, then check and clean the reads before analysis.',
        topics: ['NGS technologies', 'Quality control', 'Trimming'],
        color: 'from-green-500 to-emerald-500',
    },
    {
        title: 'Genome Assembly & Annotation',
        icon: Dna,
        date: 'Jan 6-7',
        description: 'Reconstruct a genome sequence from sequencing reads, then identify its genes and other features.',
        topics: ['Genome assembly', 'Genome annotation'],
        color: 'from-orange-500 to-red-500',
    },
    {
        title: 'Variant Calling',
        icon: GitCompare,
        date: 'Jan 7',
        description: 'Find where a sequenced sample differs from a reference genome.',
        topics: ['Variant calling'],
        color: 'from-teal-500 to-cyan-500',
    },
    {
        title: 'Resistome Profiling & AMR Analysis',
        icon: Bug,
        date: 'Jan 8',
        description: 'Detect antimicrobial resistance from genomic data and interpret the results.',
        topics: ['Genomic insights into AMR', 'CARD', 'ResFinder', 'ARG-ANNOT', 'AMR detection tools'],
        color: 'from-rose-500 to-red-500',
    },
    {
        title: 'Gene Enrichment Analysis',
        icon: BarChart3,
        date: 'Jan 8',
        description: 'Find the biological functions and pathways that are over-represented in a list of genes.',
        topics: ['Gene enrichment analysis'],
        color: 'from-amber-500 to-yellow-500',
    },
]
