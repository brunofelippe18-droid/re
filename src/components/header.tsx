import Link from "next/link";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm shadow-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/dashboard" className="text-xl font-bold text-primary font-headline">
          Economize no Casamento
        </Link>
        <nav className="hidden items-center space-x-2 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/dashboard#conteudo">CONTEÚDO</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard#suporte">SUPORTE</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard#faq">FAQ</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard#perfil">PERFIL</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard#mais-conteudos">MAIS CONTEÚDOS</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
