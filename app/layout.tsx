import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { CartProvider } from "@/contexts/cart-context"
import "./globals.css"

export const metadata: Metadata = {
  title: "Abarrotes Walter - Tu Tienda de Confianza | Productos Frescos",
  description:
    "Tienda de abarrotes familiar en Perú. Productos frescos, lácteos, carnes, frutas y verduras de calidad. Delivery por WhatsApp. ¡Compra ahora!",
  keywords: "abarrotes, tienda, productos frescos, delivery, Perú, lácteos, carnes, frutas, verduras, familia",
  authors: [{ name: "Abarrotes Walter" }],
  creator: "Abarrotes Walter",
  publisher: "Abarrotes Walter",
  robots: "index, follow",
  generator: "v0.app",
  applicationName: "Abarrotes Walter",
  referrer: "origin-when-cross-origin",
  category: "food",
  classification: "business",
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "https://abarrotes-la-familia.vercel.app",
    siteName: "Abarrotes Walter",
    title: "Abarrotes Walter - Tu Tienda de Confianza",
    description:
      "Productos frescos y de calidad para toda la familia. Encuentra todo lo que necesitas en nuestra tienda de abarrotes.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abarrotes Walter - Productos Frescos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abarrotes Walter - Tu Tienda de Confianza",
    description: "Productos frescos y de calidad para toda la familia. Delivery por WhatsApp.",
    images: ["/og-image.png"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: "#dc2626",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#dc2626" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Abarrotes Walter" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#dc2626" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "Abarrotes Walter",
              description: "Tienda de abarrotes familiar con productos frescos y de calidad",
              url: "https://abarrotes-la-familia.vercel.app",
              telephone: "+51934498803",
              address: {
                "@type": "PostalAddress",
                addressCountry: "PE",
                addressLocality: "Perú",
              },
              openingHours: "Mo-Su 08:00-20:00",
              priceRange: "S/1-S/50",
              paymentAccepted: "Cash, WhatsApp Order",
              currenciesAccepted: "PEN",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Productos de Abarrotes",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Product",
                      name: "Productos Frescos",
                      category: "Frutas y Verduras",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Product",
                      name: "Lácteos",
                      category: "Leche y Derivados",
                    },
                  },
                ],
              },
            }),
          }}
        />

        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  )
}
