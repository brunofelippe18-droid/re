import { modules } from "@/lib/data";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ModuleCard } from "@/components/module-card";
import AuthGuard from "@/components/auth-guard";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const basicPlanModules = modules.filter((m) => m.plan === 'Básico');
  const completePlanModules = modules.filter((m) => m.plan === 'Completo');

  const placeholderSections = [
    { id: 'suporte', title: 'Suporte' },
    { id: 'faq', title: 'FAQ' },
    { id: 'perfil', title: 'Perfil' },
    { id: 'mais-conteudos', title: 'Mais Conteúdos' },
  ];

  return (
    <AuthGuard>
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24 space-y-16">
        <section id="conteudo" className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold font-headline text-primary tracking-tight">Plano Básico – Segredos do Casamento Econômico 1.0</h2>
            <p className="text-muted-foreground mt-2">Comece sua jornada para um casamento dos sonhos que cabe no seu bolso.</p>
          </div>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {basicPlanModules.map((module) => (
                <CarouselItem key={module.id} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <ModuleCard module={module} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </section>

        <section className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold font-headline text-primary tracking-tight">Plano Completo – Os Segredos do Casamento Econômico 3.0</h2>
            <p className="text-muted-foreground mt-2">Acesso total a todas as ferramentas e segredos para um planejamento completo.</p>
          </div>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {completePlanModules.map((module) => (
                <CarouselItem key={module.id} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <ModuleCard module={module} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </section>

        {placeholderSections.map(section => (
          <section key={section.id} id={section.id}>
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Conteúdo para esta seção estará disponível em breve.</p>
              </CardContent>
            </Card>
          </section>
        ))}
      </main>
    </AuthGuard>
  );
}
