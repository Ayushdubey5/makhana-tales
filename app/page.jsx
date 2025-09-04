import Navbar from "../components/navbar"
import Footer from "../components/footer"
import Hero from "../components/hero"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const categories = [
    { href: "/shop?cat=playground", name: "Playground Wala" },
    { href: "/shop?cat=movie", name: "Movie Wala" },
    { href: "/shop?cat=picnic", name: "Picnic Wala" },
  ]

  return (
    <div>
      <Navbar />
      <Hero />
      <section className="container" style={{ marginTop: "1rem" }}>
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
          {categories.map((c) => (
            <Link key={c.href} href={c.href} className="chip">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="container" style={{ marginTop: "1.5rem" }}>
        <div className="grid products">
          {[
            { src: "/images/poster-festival.png", alt: "Festival Wala Crunch" },
            { src: "/images/poster-office.png", alt: "Office Wala Brunch" },
            { src: "/images/poster-school.png", alt: "School Wala Lunch" },
          ].map((i) => (
            <div key={i.src} className="card">
              <Image
                src={i.src || "/placeholder.svg"}
                alt={i.alt}
                width={1000}
                height={800}
                style={{ width: "100%", height: "auto" }}
              />
              <div
                style={{
                  padding: ".75rem .85rem 1rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <p className="h-hand" style={{ fontSize: 22 }}>
                  {i.alt}
                </p>
                <Link href="/shop" className="btn">
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
