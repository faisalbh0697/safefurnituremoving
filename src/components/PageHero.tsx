import Image from "next/image";

interface PageHeroProps {
  title: string;
  image: string;
}

export function PageHero({ title, image }: PageHeroProps) {
  return (
    <section className="relative isolate h-[220px] overflow-hidden sm:h-[380px] lg:h-[440px]">
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <h1 className="max-w-4xl text-center text-xl font-extrabold leading-snug text-white sm:text-4xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
