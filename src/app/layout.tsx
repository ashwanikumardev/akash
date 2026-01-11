import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-heading',
    display: 'swap',
    weight: ['400', '500', '600', '700', '800'],
})

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-body',
    display: 'swap',
    weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
    title: 'Live Film Production | Wedding Photography & Cinematography',
    description: 'Captured Moments, Forever Memories. Professional wedding photography and cinematic films in Noida, Delhi & Dehradun. Specializing in candid photography, pre-wedding shoots, and destination weddings.',
    keywords: 'wedding photography, wedding films, pre-wedding shoots, candid photography, destination weddings, Noida, Delhi, Dehradun, cinematography',
    authors: [{ name: 'Live Film Production' }],
    openGraph: {
        title: 'Live Film Production | Wedding Photography & Cinematography',
        description: 'Captured Moments, Forever Memories. Professional wedding photography and cinematic films.',
        type: 'website',
        locale: 'en_IN',
        siteName: 'Live Film Production',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Live Film Production | Wedding Photography & Cinematography',
        description: 'Captured Moments, Forever Memories. Professional wedding photography and cinematic films.',
    },
    viewport: 'width=device-width, initial-scale=1',
    robots: 'index, follow',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
            <body>{children}</body>
        </html>
    )
}
