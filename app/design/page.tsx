import type { Metadata } from "next";
import {
  Section,
  SectionHeading,
  Eyebrow,
  Card,
  Pill,
  Button,
  Badge,
  Input,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Design System — Mboko Sound",
  robots: { index: false, follow: false },
};

const PALETTE = [
  { name: "noir", role: "bg / fond", cls: "bg-noir border border-creme/20" },
  { name: "brun", role: "surface", cls: "bg-brun" },
  { name: "ocre", role: "accent", cls: "bg-ocre" },
  { name: "or", role: "accent-hi", cls: "bg-or" },
  { name: "creme", role: "text", cls: "bg-creme" },
  { name: "foret", role: "gradient", cls: "bg-foret" },
  { name: "terra", role: "danger", cls: "bg-terra" },
];

const TYPE = [
  { token: "text-display-1", sample: "Display 1", cls: "font-display font-black text-display-1" },
  { token: "text-display-2", sample: "Display 2", cls: "font-display font-black text-display-2" },
  { token: "text-display-3", sample: "Display 3", cls: "font-display font-black text-display-3" },
  { token: "font-body (italic)", sample: "Corps de texte en italique serif.", cls: "font-body italic text-lg" },
  { token: "ds-eyebrow", sample: "// Sur-titre", cls: "ds-eyebrow text-ocre" },
  { token: "ds-label", sample: "Libellé mono", cls: "ds-label" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-ocre/20 pt-8">
      <Eyebrow marker className="mb-6">
        {title}
      </Eyebrow>
      {children}
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-noir text-creme">
      <Section spacing="tight">
        <SectionHeading
          label="Design System"
          title="Mboko Sound"
          titleEm="Style Guide"
        />

        <div className="space-y-16">
          {/* PALETTE */}
          <Block title="Couleurs / tokens">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {PALETTE.map((c) => (
                <div key={c.name}>
                  <div className={`aspect-square w-full ${c.cls}`} />
                  <p className="mt-2 ds-label">{c.name}</p>
                  <p className="ds-label text-creme/50">{c.role}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-xs text-creme/50">
              Définis dans <code>app/globals.css</code> (:root). Modifiez-y une
              variable → tout le site suit.
            </p>
          </Block>

          {/* TYPOGRAPHIE */}
          <Block title="Typographie">
            <div className="space-y-5">
              {TYPE.map((t) => (
                <div
                  key={t.token}
                  className="flex flex-col gap-1 border-b border-creme/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className={t.cls}>{t.sample}</span>
                  <code className="ds-label text-creme/40">{t.token}</code>
                </div>
              ))}
            </div>
          </Block>

          {/* BOUTONS */}
          <Block title="Boutons">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="solid">Solid</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="solid" size="sm">
                Small
              </Button>
              <Button variant="solid" size="lg">
                Large
              </Button>
            </div>
          </Block>

          {/* PILLS */}
          <Block title="Pills">
            <div className="flex flex-wrap items-center gap-3">
              <Pill href="#">Default</Pill>
              <Pill href="#" variant="gold">
                Gold
              </Pill>
              <div className="w-48">
                <Pill href="#" size="block">
                  Block
                </Pill>
              </div>
            </div>
          </Block>

          {/* BADGES */}
          <Block title="Badges">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="gold">Gold</Badge>
              <Badge variant="muted">Muted</Badge>
            </div>
          </Block>

          {/* CARTES */}
          <Block title="Cartes">
            <div className="grid gap-4 sm:grid-cols-3">
              <Card interactive className="p-6">
                <h3 className="font-display text-lg font-bold">default</h3>
                <p className="mt-2 font-mono text-xs text-creme/60">
                  interactive
                </p>
              </Card>
              <Card variant="solid" className="p-6">
                <h3 className="font-display text-lg font-bold">solid</h3>
                <p className="mt-2 font-mono text-xs text-creme/60">bg noir</p>
              </Card>
              <Card variant="outline" className="p-6">
                <h3 className="font-display text-lg font-bold">outline</h3>
                <p className="mt-2 font-mono text-xs text-creme/60">bannière</p>
              </Card>
            </div>
          </Block>

          {/* CHAMP */}
          <Block title="Champ de saisie">
            <div className="max-w-sm">
              <Input placeholder="email@exemple.com" />
            </div>
          </Block>
        </div>
      </Section>
    </main>
  );
}
