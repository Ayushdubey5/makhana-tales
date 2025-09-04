export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e8e0d7", marginTop: "2rem" }}>
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.25rem 1rem",
          gap: "1rem",
        }}
      >
        <p style={{ opacity: 0.8 }}>© {new Date().getFullYear()} makhana tales</p>
        <div style={{ display: "flex", gap: ".75rem" }}>
          <a href="#" aria-label="Instagram">
            Instagram
          </a>
          <a href="#" aria-label="Contact">
            Contact
          </a>
          <a href="#" aria-label="Policies">
            Policies
          </a>
        </div>
      </div>
    </footer>
  )
}
