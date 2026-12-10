import { valleyVisit } from "@/i18n/cusco-valley-visit";
import { valleyBySlug, valleyClusters, valleyDetail, valleyManagementSources, valleyRoute } from "@/i18n/cusco-valley";
import { cityWalkClusters, cityWalkDetails } from "@/i18n/cusco-city-walks";
import { reviewLabel, reviewSnapshots } from "@/i18n/cusco-reviews";
import { walkingStopDetails, walkingStopLabels } from "@/i18n/cusco-walking-stops";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideLabels, guideLocales, guidePath, guides, isGuideLocale } from "@/i18n/guides";
import { cuscoPlaces, languageIndex, managers } from "@/i18n/cusco-places";
import { accessLabels, areaLabels, directionsMap, placeBySlug, placeMap, roadRoute, transportByArea, tripMap, visitLabels } from "@/i18n/cusco-visit";
import { admission, circuitPrice, details, kindLabels, sectionLabels, stayAreas, tariff } from "@/i18n/cusco-details";
import { guideClusters, regionalDetails } from "@/i18n/cusco-regional-details";
import { expandedGuideLabels, visitorNotes } from "@/i18n/cusco-visitor-notes";
import { additionalQuestions, practicalQuestions, questions } from "@/i18n/cusco-questions";
import photoData from "@/i18n/cusco-photos.json";
import SiteFooter from "@/components/SiteFooter";
import { siteUrl } from "@/app/site-url";

type Props = { params: Promise<{ locale: string; slug: string }> };
type GuidePhoto = { source: string; width: number; height: number };
const photos: Readonly<Partial<Record<string, GuidePhoto>>> = photoData;
const guideSlugs = [...guides, ...cuscoPlaces].map(({ slug }) => slug);
const touristTicket = "https://cosituc.gob.pe/inicio-web2/";

export function generateStaticParams() {
  return guideLocales.flatMap((locale) => guideSlugs.map((slug) => ({ locale, slug })));
}

async function getGuide(params: Props["params"]) {
  const { locale, slug } = await params;
  const place = placeBySlug.get(slug);
  if (!place || !isGuideLocale(locale)) notFound();

  const i = languageIndex[locale];
  const oldGuide = guides.find((entry) => entry.slug === slug);
  const copy = oldGuide?.content[locale];
  const labels = guideLabels[locale];
  const title = copy?.title ?? place.name[i];
  const description = copy?.description ?? (
    place.history[i].split(". ")[0].split("。")[0].replace(/\.$/, "") + (locale === "zh" ? "。" : ".")
  );
  return { place, locale, slug, i, title, description, copy, labels };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, locale, slug } = await getGuide(params);
  const images = photos[slug] ? [`/cusco/${slug}.webp`] : [];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: guidePath(locale, slug),
      languages: {
        ...Object.fromEntries(guideLocales.map((language) => [language, guidePath(language, slug)])),
        "x-default": guidePath("en", slug),
      },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: guidePath(locale, slug),
      images,
    },
    twitter: { card: images.length ? "summary_large_image" : "summary", title, description, images },
  };
}

export default async function GuidePage({ params }: Props) {
  const { place, locale, slug, i, title, description, copy, labels } = await getGuide(params);
  const ui = visitLabels[locale];
  const sections = sectionLabels[locale];
  const expanded = expandedGuideLabels[locale];
  const notes = visitorNotes[slug];
  const walkingDetail = walkingStopDetails[slug]?.[i];
  const walkingLabels = walkingStopLabels[locale];
  const cityWalk = cityWalkDetails[slug];
  const valley = valleyBySlug.get(slug);
  const fieldGuide = valleyVisit[slug];
  const [kind, tagline, visitTip, circuit] = valley ? valleyDetail(valley) : cityWalk ?? details[slug] ?? regionalDetails[slug];
  const published = admission[slug];
  const manager = managers[place.manager];
  const access = accessLabels[place.access];
  const hours = published?.hours?.[i] ?? access.hours[i];
  const price = published?.price?.[i] ?? (circuit ? circuitPrice(circuit)[i] : access.entry[i]);
  const valleyPlaces = ["salineras-maras", "pueblo-maras", "huchuy-qosqo", "pumamarca", "naupa-iglesia", "urubamba", "calca", "pisac-market", "awanacancha"];
  const lodgingArea = valley ? "valley" : slug === "ollantaytambo" ? slug
    : circuit === "III" || valleyPlaces.includes(slug) ? "valley"
    : ["paucartambo", "tarawasi"].includes(slug) ? "road"
    : place.area === "day" ? "south" : place.area;
  const lodging = fieldGuide?.stay[i] ?? stayAreas[lodgingArea][i];
  const photo = photos[slug];
  const review = reviewSnapshots[slug];
  const map = review?.mapUrl ?? valley?.mapUrl ?? guides.find((entry) => entry.slug === slug)?.map ?? placeMap(place);
  const directMap = ["plazoleta-santa-catalina", "mirador-qosqo-qhawarina", "plazoleta-jesus-lambarri", "plazoleta-tricentenario", "plazoleta-silvac", "pumaqchupan", "plazoleta-ladislao-espinar", "hatun-rimaqpampa", "huchuy-rimaqpampa", "plazoleta-santa-teresa", "siete-culebras", "siete-angelitos", "museo-hilario-mendivil", "museo-maximo-laura", "hatun-rumiyoc", "huchuy-qosqo", "pumamarca", "naupa-iglesia", "rumiwasi", "inkilltambo", "templo-luna", "templo-san-sebastian", "templo-san-jeronimo"].includes(slug);
  const canonical = siteUrl + guidePath(locale, slug);
  const reviewMap = review?.placeId ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapName)}&query_place_id=${review.placeId}` : map;
  const scoreText = review ? reviewLabel(review, locale) : slug === "hatun-rumiyoc" ? sections.reviewSnapshot : null;
  const official = place.source ?? manager.source;
  const managementReference = valley ? valleyManagementSources[slug] ?? official : place.manager === "city" ? official : manager.source;
  const companions = [...valleyClusters, ...guideClusters, ...cityWalkClusters].filter((group) => group.includes(slug)).flat()
    .map((nearbySlug) => placeBySlug.get(nearbySlug))
    .filter((entry) => entry !== undefined)
    .filter((entry) => entry.slug !== slug);
  const previousRelated = [...placeBySlug.values()]
    .filter((entry) => entry.slug !== slug)
    .filter((entry) => entry.area === place.area || (copy && guides.some((guide) => guide.slug === entry.slug)))
    .slice(0, 4);
  const related = [...new Set((valley || cityWalk || regionalDetails[slug] || slug === "san-blas") && companions.length
    ? [...companions, ...previousRelated]
    : [...previousRelated, ...companions])].slice(0, 7);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: canonical,
    mainEntityOfPage: canonical,
    inLanguage: locale,
    citation: official,
    ...(photo ? { image: siteUrl + `/cusco/${slug}.webp` } : {}),
    about: { "@type": "TouristAttraction", name: place.name[i], address: place.address, hasMap: map },
  };
  const route = valley ? [valley.arrival[i], valley.continuation[i], ...(fieldGuide ? [fieldGuide.extraRoute[i]] : [])] : copy?.steps ?? place.walk[i]
    .split(locale === "zh" ? /(?<=。)/ : /(?<=[.!?])\s+/)
    .filter(Boolean);

  const faq = practicalQuestions[locale];
  const nextStops = [...new Set(companions)].slice(0, 3);
  const attractionLinks = nextStops.map((entry) => (
    <li key={entry.slug}><Link href={guidePath(locale, entry.slug)}>{entry.name[i]}</Link></li>
  ));
  const arrival = valley?.arrival[i] ?? notes?.arrival[i] ?? route[0];
  const firstPhoto = copy?.photo ?? place.photoTip[i];

  return (
    <div lang={locale}>
      <nav className="site-nav scrolled cusco-guide-nav">
        <Link href={`/${locale}#walking-guides`}>{labels.home}</Link>
        <div className="lang-switcher">
          {guideLocales.map((language) => (
            <Link className={`lang-btn${language === locale ? " active" : ""}`} key={language}
              href={guidePath(language, slug)} hrefLang={language} lang={language}
              aria-current={language === locale ? "page" : undefined}>
              {{ en: "EN", es: "ES", zh: "中文" }[language]}
            </Link>
          ))}
        </div>
      </nav>
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <header className="cusco-guide-header">
          {photo && (
            <div className="hero-bg cusco-guide-cover">
              <Image src={`/cusco/${slug}.webp`} alt="" fill sizes="100vw" preload unoptimized />
            </div>
          )}
          <div className="section hero-content">
            <p className="hero-tagline">{sections.region}</p>
            <h1 className="hero-title">{title}</h1>
            <p>{tagline[i]}</p>
            <dl className="cusco-guide-summary">
              <div><dt>{ui.hours}</dt><dd>{hours}</dd></div>
              <div><dt>{ui.address}</dt><dd><a href={map}>{place.address}</a></dd></div>
              <div>
                <dt>{ui.rating}</dt>
                {scoreText && <dd>{scoreText}</dd>}
                <dd><a href={reviewMap}>{ui.liveReviews}</a></dd>
              </div>
            </dl>
            <div className="cusco-guide-actions">
              <a className="hero-cta" href={map}>{labels.map}</a>
              <a href="#visitor-reviews">{ui.rating}</a>
            </div>
          </div>
        </header>
        <article className="section cusco-guide-article">
          <nav className="cusco-guide-contents" aria-label={ui.visit}>
            <a href="#discover">{sections.intro}</a>
            <a href="#about">{ui.management}</a>
            <a href="#basic-information">{ui.basic}</a>
            <a href="#admission">{ui.entry}</a>
            <a href="#visit-route">{place.area === "day" ? roadRoute[i] : labels.route}</a>
            <a href="#photo-spots">{labels.photo}</a>
            <a href="#faq">{labels.faq}</a>
            <a href="#location">{sections.location}</a>
          </nav>
          <section id="discover">
            <h2>{sections.intro}</h2>
            <p>{description}</p>
            {(slug === "hatun-rumiyoc" || slug === "san-blas") && (
              <p><Link href={guidePath(locale, "museo-hilario-mendivil")}>
                {placeBySlug.get("museo-hilario-mendivil")?.name[i]}
              </Link></p>
            )}
          </section>
          <section id="visit-planning">
            <h2>{ui.visit}</h2>
            <p>{visitTip[i]}</p>
          </section>
          <section id="highlights">
            <h2>{sections.highlights}</h2>
            <p>{fieldGuide?.focus[i] ?? (copy ? place.history[i] : place.history[i].split(locale === "zh" ? /(?<=。)/ : /(?<=[.!?])\s+/).filter(Boolean).at(-1))}</p>
          </section>
          {slug !== "hatun-rumiyoc" && (
            <section id="about" className="info-card cusco-guide-management">
              <h2>{walkingLabels.about(place.name[i])}</h2>
              {valley ? <p>{valley.management[i]}</p> : (
                <p><strong>{ui.management}</strong> · {place.manager === "city"
                  ? walkingLabels.municipal(manager.name[i])
                  : walkingDetail ? walkingLabels.operator(manager.name[i]) : manager.name[i]}</p>
              )}
              <p>{place.history[i]}</p>
              <p>{price}</p>
              <p><a href={managementReference}>{ui.official}</a></p>
            </section>
          )}
          {slug === "hatun-rumiyoc" && <section id="about" className="info-card cusco-guide-management">
            <h2>{ui.about}</h2>
            <p><strong>{ui.management}</strong> · {manager.name[i]}</p>
            {copy && <p>{place.history[i]}</p>}
            <p><a href={managementReference}>{ui.official}</a></p>
          </section>}
          <section id="basic-information" className="info-card cusco-guide-basics">
            <h2>{ui.basic}</h2>
            <table className="cusco-guide-table" aria-label={ui.basic}>
              <tbody>
                {([
                  [sections.name, place.name[i]],
                  [sections.kind, kindLabels[kind][i]],
                  [ui.address, <a href={map}>{place.address}</a>],
                  [expanded.entrance, arrival],
                  [sections.highlights, tagline[i]],
                  [sections.city, sections.region],
                  [ui.area, areaLabels[place.area][i]],
                  [ui.management, valley?.management[i] ?? manager.name[i]],
                  [ui.hours, hours],
                  [ui.entry, price],
                ] as const).map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
              </tbody>
            </table>
          </section>
          <section id="opening-hours">
            <h2>{ui.hours}</h2>
            <p>{hours}</p>
            {published?.hours && <p>{sections.checked} <a href={published.source}>{sections.operator}</a></p>}
          </section>
          <section id="admission">
            <h2>{ui.entry}</h2>
            <p>{price}</p>
            {published?.price && <p><a href={published.source}>{sections.operator}</a></p>}
            {circuit && <p><a href={tariff}>{ui.tickets}</a> · <a href={touristTicket}>{sections.operator}</a></p>}
          </section>
          <section id="transport">
            <h2>{ui.transport}</h2>
            <p>{valley?.arrival[i] ?? (copy || directMap || cityWalk ? place.walk[i] : transportByArea[place.area][i])}</p>
            {notes ? <p><strong>{expanded.access}</strong> · {notes.arrival[i]}</p>
              : !copy && !directMap && !cityWalk && !valley && <p><strong>{expanded.entrance}</strong> · {place.walk[i]}</p>}
            <p><a href={directMap ? map : directionsMap(place)}>
              {directMap ? labels.map : tripMap[i]}
            </a></p>
          </section>
          <section id="history-and-architecture">
            <h2>{labels.history}</h2>
            <p>{walkingDetail ?? copy?.history ?? place.history[i]}</p>
            {notes && <><h3>{expanded.experience}</h3><p>{notes.experience[i]}</p></>}
            {photo && (
              <figure className="cusco-guide-photo">
                <Image src={`/cusco/${slug}.webp`} alt={place.name[i]} width={photo.width} height={photo.height}
                  sizes="(max-width: 850px) 90vw, 48rem" unoptimized />
                <figcaption><a href={photo.source}>{ui.photo}</a></figcaption>
              </figure>
            )}
          </section>
          <section id="visit-route">
            <h2>{place.area === "day" ? roadRoute[i] : labels.route}</h2>
            <ol>{route.map((step) => <li key={step}>{step}</li>)}</ol>
          </section>
          {valley && (
            <section id="sacred-valley-itinerary">
              <h2>{valleyRoute.title[i]}</h2>
              <p>{valleyRoute.publicTransport[i]}</p>
              <p>{valleyRoute.privateTransport[i]}</p>
              <p><a href={valleyRoute.source}>{labels.source}</a></p>
              <p><Link href={`/${locale}#sacred-valley`}>{ui.near}</Link></p>
            </section>
          )}
          <section id="visiting-notes">
            <h2>{sections.notice}</h2>
            <p>{access.advice[i]}</p>
            {fieldGuide && <p>{fieldGuide.preparation[i]}</p>}
          </section>
          <section id="photo-spots">
            <h2>{labels.photo}</h2>
            <p>{firstPhoto}</p>
          </section>
          <section id="where-to-stay">
            <h2>{sections.stay}</h2>
            <p>{lodging}</p>
          </section>
          <section id="visitor-reviews">
            <h2>{ui.rating}</h2>
            {scoreText && <p>{review ? <a href={review.source}>{scoreText}</a> : scoreText}</p>}
            <p>{expanded.live}</p>
            <p><a href={reviewMap}>{ui.liveReviews}</a></p>
          </section>
          <section id="location">
            <h2>{sections.location}</h2>
            <p>{place.address}</p>
            <p><a href={map}>{labels.map}</a></p>
          </section>
          <section id="faq">
            <h2>{labels.faq}</h2>
            <h3>{copy?.question ?? place.faqQuestion?.[i] ?? questions[slug]?.[i]}</h3>
            <p>{copy?.answer ?? place.faq[i]}</p>
            {fieldGuide?.questions.map(([question, answer]) => (
              <div key={question[i]}>
                <h3>{question[i]}</h3>
                <p>{answer[i]}</p>
              </div>
            ))}
            {additionalQuestions[slug] ? additionalQuestions[slug].map(([question, answer]) => (
              <div key={question[i]}>
                <h3>{question[i]}</h3>
                <p>{answer[i]}</p>
              </div>
            )) : (
              <>
                <h3>{faq.arrival}</h3>
                <p>{arrival} <a href={map}>{labels.map}</a></p>
                <h3>{faq.admission}</h3>
                <p>{price}</p>
                <h3>{faq.photography}</h3>
                <p>{firstPhoto}</p>
                <h3>{faq.timing}</h3>
                <p>{visitTip[i]}</p>
                {attractionLinks.length > 0 && (
                  <>
                    <h3>{faq.onward}</h3>
                    <ul>{attractionLinks}</ul>
                  </>
                )}
              </>
            )}
          </section>
          <section>
            <h2>{ui.related}</h2>
            <ul>
              {related.map((entry) => (
                <li key={entry.slug}><Link href={guidePath(locale, entry.slug)}>{guides.find((guide) => guide.slug === entry.slug)?.content[locale].title ?? entry.name[i]}</Link></li>
              ))}
            </ul>
            <p><Link href={`/${locale}#nearby-places`}>{ui.near}</Link></p>
          </section>
          <p><a href={official}>{labels.source}</a></p>
        </article>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
