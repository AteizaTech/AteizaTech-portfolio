import type { Metadata } from 'next';
import Script from 'next/script';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/layout/Footer';
import { SplashScreen } from '@/components/splash/SplashScreen';
import { siteConfig } from '@/config/site';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  title: {
    default: `${siteConfig.brandName} — ${siteConfig.ownerName}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    'Personal technology portfolio of Abdulmumin Abubakar Sideeq (AteizaTech), an AI Engineer & Cybersecurity Practitioner documenting intelligent systems and security lab work.',
  openGraph: {
    title: `${siteConfig.brandName} — ${siteConfig.professionalTitle}`,
    description:
      'Engineering Intelligence. Strengthening Security. Portfolio of Abdulmumin Abubakar Sideeq across AI Engineering and Cybersecurity.',
    type: 'website',
    siteName: siteConfig.brandName,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.brandName} — ${siteConfig.professionalTitle}`,
    description:
      'Engineering Intelligence. Strengthening Security. AI Engineering & Cybersecurity portfolio of Abdulmumin Abubakar Sideeq.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.ownerName,
    alternateName: siteConfig.brandName,
    jobTitle: siteConfig.professionalTitle,
    sameAs: [siteConfig.contact.githubUrl, siteConfig.contact.linkedinUrl],
    knowsAbout: ['Artificial Intelligence Engineering', 'Cybersecurity', 'Machine Learning', 'Network Security'],
  };

  return (
    <html
      lang="en"
      className={`dark ${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[#f6faf8] text-neutral-950 antialiased dark:bg-[#050807] dark:text-[#F0F5F2]"
        suppressHydrationWarning
      >
        <Script id="ateizatech-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('ateizatech-theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}var isHome=window.location.pathname==='/';var seen=sessionStorage.getItem('ateizatech-splash-seen')==='1';var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(isHome&&!seen&&!reduced){document.documentElement.setAttribute('data-splash','active');}}catch(e){}})();`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>
          <SplashScreen />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
