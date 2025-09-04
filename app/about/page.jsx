import Navbar from "../../components/navbar"
import Footer from "../../components/footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div>
      <Navbar />
      <main className="container mandala-bg" style={{ padding: "1.25rem 0" }}>
        <h1 className="h-hand" style={{ fontSize: 36 }}>
          Our Story
        </h1>
        <p style={{ maxWidth: 720, marginTop: 6 }}>
          Born from the love of light, honest snacking, Makhana Tales blends traditional roasting with playful moments.
          Each pack carries the spirit of hand-drawn stories — playgrounds, picnics, movie nights and more.
        </p>

        <div className="timeline" style={{ marginTop: "1.25rem" }}>
          <div className="step">
            <h3 className="h-hand" style={{ fontSize: 24 }}>
              It started in our kitchen
            </h3>
            <p>Small-batch makhana with family spice blends and a lot of taste tests.</p>
          </div>
          <div className="step">
            <h3 className="h-hand" style={{ fontSize: 24 }}>
              Doodles became a language
            </h3>
            <p>We sketched moments that makhana accompanies — chai chats, gym reps, and festival lights.</p>
          </div>
          <div className="step">
            <h3 className="h-hand" style={{ fontSize: 24 }}>
              From bowls to boxes
            </h3>
            <p>We kept it clean, roasted and real — now shipping across the country.</p>
          </div>
        </div>

        <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap", marginTop: "1rem" }}>
          {["/images/poster-playground.png", "/images/poster-movie.png", "/images/poster-picnic.png"].map((src) => (
            <Image
              key={src}
              src={src || "/placeholder.svg"}
              alt="Poster collage"
              width={360}
              height={460}
              style={{ borderRadius: 12 }}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
