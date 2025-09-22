import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body>
                <div className="min-h-screen flex flex-col">
                    <Header />
                    {children}
                    <Footer />
                </div>
            </body>
        </html>
    )
}
