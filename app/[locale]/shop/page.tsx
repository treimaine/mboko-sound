import { getDictionary, type Locale } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/shop-preview";
import { Reveal } from "@/components/reveal";
import { Newsletter } from "@/components/newsletter";

export default function ShopPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <section className="px-[5vw] pb-20 pt-36">
        <Reveal>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.35em] text-ocre">
            // {dict.shop.label}
          </p>
          <h1 className="font-display text-[clamp(2.6rem,7vw,5.5rem)] font-black leading-tight">
            {dict.shop.title}
            <br />
            <em className="italic text-ocre">{dict.shop.titleEm}</em>
          </h1>
          <p className="mt-6 max-w-xl italic text-creme/80">{dict.shop.intro}</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} dict={dict} locale={locale} index={i} />
          ))}
        </div>
      </section>
      <Newsletter dict={dict} locale={locale} />
    </>
  );
}
