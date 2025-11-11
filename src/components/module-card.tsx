import Link from 'next/link';
import Image from 'next/image';
import type { Module } from '@/lib/data';

export function ModuleCard({ module }: { module: Module }) {
  return (
    <Link href={`/dashboard/modules/${module.id}`} className="block group">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:scale-105">
        <Image
          src={module.image.imageUrl}
          alt={module.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300"
          data-ai-hint={module.image.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-headline text-lg font-bold leading-tight text-primary">{module.title}</h3>
          <p className="mt-1 text-xs text-neutral-300">{module.description}</p>
        </div>
      </div>
    </Link>
  );
}
