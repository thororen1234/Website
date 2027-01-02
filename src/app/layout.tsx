import "@/styles/global.css"
import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { ThemeProvider } from "@/components/ThemeProvider"
import { siteUrl } from "@/consts"

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    icons: { icon: { url: "/assets/favicon.png", type: "image/png" } },
}

export const viewport: Viewport = {
    themeColor: "#970000ff",
}

const themeScript = `try{var p=new URLSearchParams(location.search).get('theme');var s=p==='eva-01'||p==='default'?p:localStorage.getItem('site-skin');if(s!=='eva-01'&&s!=='default'){s='default'}localStorage.setItem('site-skin',s);document.documentElement.setAttribute('data-skin',s);var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';localStorage.setItem('theme',t)}document.documentElement.setAttribute('data-theme',s==='eva-01'?'dark':t)}catch(e){}`

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <link
                    rel="preload"
                    href="/assets/fonts/InterVariable.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
            </head>
            <body>
                <ThemeProvider>{children}</ThemeProvider>

                <div style={{ display: "none" }}>
                    <a
                        href="https://www.abuseipdb.com/user/201906"
                        title="AbuseIPDB is an IP address blacklist for webmasters and sysadmins to report IP addresses engaging in abusive behavior on their networks"
                    >
                        <img
                            src="https://www.abuseipdb.com/contributor/201906.svg"
                            alt="AbuseIPDB Contributor Badge"
                            style={{ width: 401 }}
                        />
                    </a>
                </div>
            </body>
        </html>
    )
}
