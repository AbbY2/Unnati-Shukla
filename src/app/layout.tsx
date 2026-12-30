import type { Metadata, Viewport } from 'next';
// Cascade layer order MUST load first (locks reset < base < astryx-base <
// astryx-theme < components < utilities), then Astryx styles + neutral base
// tokens, then our globals (Tailwind + brand overrides).
import './layers.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import { themes, defaultThemeSlug } from '@/astryx-themes';
import './globals.css';
import { Theme } from '@astryxdesign/core/theme';
import { beVietnamPro, spectral, splineMono } from './fonts';
import { clinic, doctor } from '@/lib/content';
import SmoothScroll from '@/components/providers/SmoothScroll';
import ThemeProvider from '@/components/providers/ThemeProvider';
import ScrollProgress from '@/components/ui/ScrollProgress';

const siteUrl = 'https://unnatiretina.clinic';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinic.name} — Advanced Retina Care in ${clinic.city}`,
    template: `%s · ${clinic.name}`,
  },
  description: `${clinic.name}, ${clinic.city}. ${doctor.name}, ${doctor.role}. Advanced retina imaging, vitreoretinal surgery and compassionate, personalised care to protect your vision.`,
  keywords: [
    'retina clinic Ahmedabad',
    'vitreoretinal surgeon',
    'diabetic retinopathy',
    'retinal detachment',
    'macular degeneration',
    'OCT scan',
    'retina specialist Gujarat',
    doctor.name,
  ],
  authors: [{ name: doctor.name }],
  openGraph: {
    type: 'website',
    title: `${clinic.name} — Advanced Retina Care`,
    description: `Specialist retina care with ${doctor.name}. Advanced diagnostics and compassionate treatment.`,
    url: siteUrl,
    siteName: clinic.name,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${clinic.name} — Advanced Retina Care`,
    description: `Specialist retina care in ${clinic.city} with ${doctor.name}.`,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: '#f5f0e6',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: clinic.name,
  medicalSpecialty: 'Ophthalmology',
  address: {
    '@type': 'PostalAddress',
    addressLocality: clinic.city,
    addressRegion: clinic.state,
    addressCountry: 'IN',
  },
  physician: {
    '@type': 'Physician',
    name: doctor.name,
    medicalSpecialty: 'Ophthalmology',
  },
  url: siteUrl,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${beVietnamPro.variable} ${spectral.variable} ${splineMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        {/* Entrances start hidden; without JavaScript, show everything. */}
        <noscript>
          <style>{'[style*="opacity:0"]{opacity:1!important;filter:none!important;transform:none!important;clip-path:none!important}'}</style>
        </noscript>
        {/* DIRECTION CONTRACT — emitted as a real HTML comment (JSX comments are
           stripped at compile), first child of <body>, so it survives the build. */}
        <div
          hidden
          dangerouslySetInnerHTML={{
            __html: `<!--
DIRECTION CONTRACT · Living Atlas of Sight · seed: unnati-retina-v1
THESIS: The clinic as a living ophthalmic atlas — ink linework on warm archival paper, alive with motion. Refuses the glowing-iris-on-black rut every eye clinic ships (and this site used to be).
OWN-WORLD: Warm ivory ground + deep blue-slate ink; one reserved clinical-blue "alive" accent; one reserved vermilion urgency signal; faint measurement grid; Spectral serif display, Be Vietnam Pro UI, Spline Sans Mono specimen labels; engraved hairline plates.
STORY: A visitor facing sight loss reads authority + intricate care, and books / calls / WhatsApps with confidence.
FIRST VIEWPORT: Ivory plate under a measurement grid; an anatomically true eye cross-section draws itself, light enters and converges on the fovea, and the signal leaves along the optic nerve; serif headline with italic emphasis; specimen labels; primary Book action in accent.
FORM: ophthalmic/anatomical atlas plate (grounded #6 of 7), raised by one ray of light carried through the page, odometer stats, self-drawing plates, and a reserved urgency signal.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Theme theme={themes[defaultThemeSlug]} mode="light">
          <ThemeProvider>
            <ScrollProgress />
            <SmoothScroll>{children}</SmoothScroll>
          </ThemeProvider>
        </Theme>
      </body>
    </html>
  );
}
