import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const SITE_URL = "https://sevenfold.so";

const KEVIN = {
    "@type": "Person",
    "@id": "https://www.kevinliu.studio/#kevin",
    name: "Kevin Liu",
    url: "https://www.kevinliu.studio",
    sameAs: [
        "https://github.com/Kevin-Liu-01",
        "https://x.com/kevskgs",
        "https://www.linkedin.com/in/kevin-liu-princeton",
    ],
};

const JSON_LD = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sevenfold",
    url: SITE_URL,
    author: KEVIN,
    creator: KEVIN,
}).replace(/</g, "\\u003c");

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Sevenfold – All-In-One Agentic Research Workspace",
        template: "%s | Sevenfold",
    },
    description:
        "Sevenfold unifies discovery, reading, annotation and writing into one project-aware platform.",
    keywords: [
        "research workflow",
        "academic research",
        "AI research assistant",
        "paper management",
        "citation management",
        "research platform",
        "scientific writing",
        "literature review",
        "research tools",
        "knowledge management",
    ],
    openGraph: {
        title: "Sevenfold – All-In-One Agentic Research Workspace",
        description:
            "Sevenfold unifies discovery, reading, annotation and writing into one project-aware platform.",
        url: SITE_URL,
        siteName: "Sevenfold",
        images: [
            {
                url: "/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Sevenfold – All-In-One Agentic Research Workspace",
                type: "image/jpeg",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        site: "@sevenfoldso",
        title: "Sevenfold – All-In-One Agentic Research Workspace",
        description:
            "Sevenfold unifies discovery, reading, annotation and writing into one project-aware platform.",
        creator: "@kevskgs",
        images: ["/og-image.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    alternates: {
        canonical: "/",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#FFFFFF",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON_LD }}
                />
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
