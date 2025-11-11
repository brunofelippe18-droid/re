import { notFound } from 'next/navigation';
import { modules } from '@/lib/data';
import AuthGuard from '@/components/auth-guard';
import { Header } from '@/components/header';
import { YouTubePlayer } from '@/components/youtube-player';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PlayCircle } from 'lucide-react';

export default function ModulePage({ params }: { params: { moduleId: string } }) {
  const module = modules.find((m) => m.id === params.moduleId);

  if (!module) {
    notFound();
  }

  return (
    <AuthGuard>
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">{module.title}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{module.description}</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {module.lessons.map((lesson, index) => (
              <AccordionItem key={lesson.id} value={`item-${index}`} className="border border-border bg-card rounded-lg shadow-md">
                <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                  <div className="flex items-center gap-4">
                    <PlayCircle className="h-6 w-6 text-accent" />
                    <span>{lesson.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-0">
                  <div className="space-y-4">
                    <YouTubePlayer videoId={lesson.youtubeVideoId} />
                    <p className="text-muted-foreground leading-relaxed">
                      {lesson.description}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
    </AuthGuard>
  );
}

export async function generateStaticParams() {
  return modules.map((module) => ({
    moduleId: module.id,
  }));
}
