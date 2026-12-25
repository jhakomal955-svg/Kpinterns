import { Poppins } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "../components/LayoutWrapper.jsx";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { Analytics } from "@vercel/analytics/next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const SITE_URL = "https://www.Kpinterns.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kpinterns - Internship and courses provider",
    template: "%s | Kpinterns.com",
  },
  description:
    "Kp Interns is India's leading learning and credit compliance partner – helping UG and diploma students complete AICTE & UGC compliant internships and courses under NEP-2020 with verifiable certificates.",
  keywords: [
    "Kpinterns",
    "Kpinterns",
    "Kpinterns.com",
    "kpinterns.com",
    "Kpinterns",
    "Kpinterns.com",
    "kpinterns.com",
    "AICTE internship",
    "UGC NEP 2020 internship",
    "B.Tech internship Bihar",
    "Diploma internship",
    "online courses for UG students",
    "verifiable internship certificate",
    "AKU BEU syllabus CGPA calculator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kpinterns.com",
    title: "Kpinterns - Internship and courses provider",
    description:
      "AICTE & UGC compliant 120-hour training, internships, and skill courses for UG and diploma students with verifiable QR certificates.",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Kpinterns - Internship and courses platform for UG students",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kpinterns - Internship and courses provider",
    description:
      "AICTE & UGC compliant internships and courses for UG students across India.",
    images: ["/banner.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Kpinterns",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      sameAs: [
        "https://www.linkedin.com/company/Kpinterns.com/",
        "https://youtube.com/@Kpinterns",
        "https://www.instagram.com/Kpinterns020",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9201234828",
        contactType: "customer support",
        email: "info@Kpinterns.com",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Kpinterns",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/verify?id={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col font-poppins">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AdminAuthProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </AdminAuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
