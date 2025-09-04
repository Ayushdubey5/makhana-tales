import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="mandala-bg" style={{ padding: "4rem 0 2rem" }}>
      <div className="container" style={{ display: "grid", gap: "1.5rem", alignItems: "center" }}>
        <div>
          <h1 className="h-hand text-balance" style={{ fontSize: 48, lineHeight: 1.1 }}>
            Wholesome Munch, Anytime Wala.
          </h1>
          <p style={{ maxWidth: 560, marginTop: 8 }}>
            Airy, honest and delightfully crunchy foxnuts for every moment — playground, office, movie night or morning
            chai.
          </p>
          <div style={{ display: "flex", gap: ".75rem", marginTop: "1rem" }}>
            <Link className="btn primary" href="/shop">
              Shop Now
            </Link>
            <Link className="btn" href="/about">
              Our Story
            </Link>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, alignItems: "center" }}>
          <Image
            src="/images/poster-movie.png"
            alt="Movie Wala Crunch poster"
            width={350}
            height={460}
            style={{ borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,.12)" }}
          />
          <Image
            src="/images/poster-playground.png"
            alt="Playground Wala Munch poster"
            width={350}
            height={460}
            style={{ borderRadius: 16, transform: "rotate(-2deg)", boxShadow: "0 8px 24px rgba(0,0,0,.12)" }}
          />
          <Image
            src="/images/poster-morning.png"
            alt="Morning Wala Munch poster"
            width={350}
            height={460}
            style={{ borderRadius: 16, transform: "rotate(2deg)", boxShadow: "0 8px 24px rgba(0,0,0,.12)" }}
          />
        </div>
      </div>
    </section>
  )
}
