import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <section className={cn("surface-glow border-b border-border", className)}>
      <div className="container-page py-20 lg:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="heading-xl mt-6 max-w-3xl">{title}</h1>
        {description ? (
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
    </section>
  );
}
