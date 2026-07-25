import type { Metadata } from "next";
import {
  ActionBand,
  Badge,
  Card,
  IndexLabel,
  Input,
  KineticHeading,
  Pill,
  PosterRow,
  PosterSection,
  TickerBand,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Affiche Cinétique — Mboko Sound",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: "Ink", value: "bg-noir text-creme", role: "Fond / masse" },
  { name: "Paper", value: "bg-creme text-noir", role: "Pause / contraste" },
  { name: "Signal", value: "bg-ocre text-creme", role: "Action / énergie" },
];

export default function DesignSystemPage() {
  return (
    <main>
      <PosterSection tone="ink" ghost="System">
        <KineticHeading index="00" label="Design system" title="Affiche" accent="Cinétique" />
        <p className="max-w-2xl font-editorial text-xl italic text-creme/75">
          Une identité éditoriale en mouvement : masses typographiques, ruptures
          obliques, bandes de signal et informations indexées.
        </p>
      </PosterSection>

      <PosterSection tone="paper" spacing="tight">
        <IndexLabel index="01" className="mb-8">Couleurs</IndexLabel>
        <div className="grid border border-noir md:grid-cols-3">
          {COLORS.map((color) => (
            <div
              key={color.name}
              className={`${color.value} flex aspect-[4/3] flex-col justify-between border-b border-noir p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0`}
            >
              <span className="font-display text-5xl uppercase">{color.name}</span>
              <span className="font-mono text-[9px] uppercase tracking-[.22em]">{color.role}</span>
            </div>
          ))}
        </div>
      </PosterSection>

      <PosterSection tone="ink" ghost="Type">
        <IndexLabel index="02" className="mb-8">Typographie</IndexLabel>
        <h2 className="font-display text-[clamp(6rem,18vw,18rem)] uppercase leading-[.7] tracking-[-.06em]">
          John Solo
        </h2>
        <p className="poster-outline font-display text-[clamp(4rem,13vw,13rem)] uppercase leading-[.75]">
          Mboko Sound
        </p>
        <p className="mt-12 max-w-xl font-editorial text-xl italic">
          La serif ne porte que la voix, le récit et les respirations.
        </p>
      </PosterSection>

      <PosterSection tone="signal" spacing="tight">
        <IndexLabel index="03" className="mb-8">Actions</IndexLabel>
        <div className="grid gap-5 md:grid-cols-2">
          <ActionBand href="#rows" tone="paper" width="full">Écouter Bôtcho</ActionBand>
          <ActionBand href="#rows" tone="ink" width="full">Rejoindre le mouvement</ActionBand>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Pill href="#rows">YouTube</Pill>
          <Pill href="#rows">Spotify</Pill>
          <Badge className="border-creme text-creme">Bientôt</Badge>
        </div>
      </PosterSection>

      <PosterSection id="rows" tone="paper">
        <IndexLabel index="04" className="mb-8">Rangées éditoriales</IndexLabel>
        <div className="border-t-2 border-noir">
          <PosterRow index="01" title="Amio" meta="Single · 2026" />
          <PosterRow index="02" title="Bôtcho" meta="Single · 2026" />
          <PosterRow index="03" title="Père" meta="Single · 2026" />
        </div>
      </PosterSection>

      <PosterSection tone="ink" spacing="tight">
        <IndexLabel index="05" className="mb-8">Cadres & saisie</IndexLabel>
        <div className="grid gap-12 md:grid-cols-2">
          <Card interactive className="p-8">
            <p className="font-display text-5xl uppercase leading-none">Poster frame</p>
            <p className="mt-5 font-editorial italic text-creme/70">
              Pour les compositions secondaires, jamais pour remplacer une bande
              d’action.
            </p>
          </Card>
          <div>
            <Input placeholder="Ton email" />
            <ActionBand href="#top" tone="signal" width="full" className="mt-6">
              Rejoindre
            </ActionBand>
          </div>
        </div>
      </PosterSection>

      <TickerBand
        items={["Héritage", "Authenticité", "Transmission", "Mboko Sound"]}
        tone="signal"
      />
    </main>
  );
}
