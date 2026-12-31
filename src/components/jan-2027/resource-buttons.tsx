import { Button } from '@/components/ui/button'
import { FileText, NotebookText } from 'lucide-react'
import type { Resources } from './data'

export function ResourceButtons({ resources }: { resources?: Resources }) {
    if (!resources?.colab && !resources?.slides) {
        return <p className="text-xs text-muted-foreground">Slides and notebook to be shared</p>
    }

    return (
        <div className="flex flex-wrap gap-2">
            {resources.colab && (
                <Button size="sm" className="h-8 gap-1.5 text-xs bg-[#f9ab00] text-black hover:bg-[#e09a00]" asChild>
                    <a href={resources.colab} target="_blank" rel="noopener noreferrer">
                        <NotebookText className="size-3.5" />
                        Colab
                    </a>
                </Button>
            )}
            {resources.slides && (
                <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs" asChild>
                    <a href={resources.slides} target="_blank" rel="noopener noreferrer">
                        <FileText className="size-3.5" />
                        Slides
                    </a>
                </Button>
            )}
        </div>
    )
}
