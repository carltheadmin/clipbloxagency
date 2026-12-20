import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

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
    <section className={cn("noise surface-glow grid-bg relative overflow-hidden border-b border-border", className)}>
      <div className="container-page relative py-20 lg:py-24">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="heading-xl mt-6 max-w-3xl text-white">{title}</h1>
          {description ? (
            <p className="lead mt-7 max-w-2xl">{description}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
