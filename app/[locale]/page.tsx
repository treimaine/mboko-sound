import { getDictionary, type Locale } from "@/lib/i18n";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import {
  MusicSection,
  LiveSection,
  StorySection,
  BookingSection,
} from "@/components/sections";
import { ShopPreview } from "@/components/shop-preview";
import { Newsletter } from "@/components/newsletter";

export default function Home({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <Marquee items={dict.marquee} />
      <MusicSection locale={locale} dict={dict} />
      <ShopPreview locale={locale} dict={dict} />
      <LiveSection locale={locale} dict={dict} />
      <StorySection dict={dict} />
      <Newsletter dict={dict} locale={locale} />
      <BookingSection dict={dict} />
    </>
  );
}
