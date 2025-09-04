import "./globals.css"
import "../styles/theme.css"
import Providers from "./providers"

export const metadata = {
  title: "makhana tales",
  description: "Wholesome Munch, Anytime Wala."
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Handlee&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/images/logo.jpg" />
        <meta name="theme-color" content="#c7a34b" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
