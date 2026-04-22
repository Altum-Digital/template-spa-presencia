import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

const steps = [
  {
    icon: "clock",
    title: "Llega 15 minutos antes",
    description: "Para cambiarte, recibir el té ceremonial y aflojar el ritmo antes de entrar a cabina.",
  },
  {
    icon: "drop",
    title: "Hidrátate bien",
    description: "Un vaso de agua antes y después potencia el efecto de cada ritual. Evita cafeína 2 horas antes.",
  },
  {
    icon: "heart",
    title: "Ropa cómoda",
    description: "Te proveemos bata, sandalias y kit completo. Deja joyas y preocupaciones fuera.",
  },
  {
    icon: "moon",
    title: "Celular en silencio",
    description: "Este es un espacio de silencio. El silencio aquí es tratamiento, no cortesía.",
  },
];

export function VisitPreparation() {
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">Prepara tu visita</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Para aprovechar cada minuto
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((s, i) => (
            <div key={s.title} className={`text-center reveal reveal-delay-${(i % 4) + 1} ${inView ? "reveal-in" : ""}`}>
              <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-surface-alt text-brand flex items-center justify-center border border-brand/10">
                <Icon name={s.icon} className="w-6 h-6" />
              </div>
              <h3 className="font-display italic font-light text-xl text-brand mb-3 tracking-ritual">
                {s.title}
              </h3>
              <p className="text-sm text-ink-muted font-light leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
