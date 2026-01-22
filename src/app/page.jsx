"use client"
import styled from "styled-components"
import { useState } from "react" // 'useState' untuk "ingatan" halaman

import Header from "./components/header"
import Footer from "./components/footer"
import Sidebar from "./components/sidebar"
import ButtonShowcase from "./components/buttonShowcase"
import CardShowcase from "./components/cardShowcase"
import HeaderShowcase from "./components/headerShowcase"
import FooterShowcase from "./components/footerShowcase"
import SidebarShowcase from "./components/sidebarShowcase"

const LayoutWrapper = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 240px 1fr; /* Sidebar dibuat sedikit lebih lebar */
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  height: 100vh;
  background: var(--brand-bg-light); /* Warna BG Biru Muda */
  color: #222;
`

const SidebarArea = styled.div`
  grid-area: sidebar;
  background: #ffffff; /* Sidebar jadi putih */
  color: #111111; /* Teks jadi hitam */
  border-right: 1px solid #e5e5e5; /* Border abu-abu muda */
  padding-top: 20px;
`

const HeaderArea = styled.div`
  grid-area: header;
  background: #ffffff;
  border-bottom: 1px solid #e5e5e5;
`

const MainArea = styled.main`
  grid-area: main;
  padding: 24px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
  background: var(--brand-bg-light); /* Warna BG Biru Muda */
`

const FooterArea = styled.div`
  grid-area: footer;
  background: #ffffff;
  border-top: 1px solid #e5e5e5;
`

const Section = styled.section`
  background: #fff;
  border-radius: 16px; /* Dibuat lebih bulat (gaya Apple) */
  padding: 24px;
  border: 1px solid #e5e5e5;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); /* Shadow lebih halus */

  h2 {
    font-size: 20px;
    margin-bottom: 16px;
    color: #111;
    border-bottom: 1px solid #e5e5e5;
    padding-bottom: 8px;
  }
`

// Halaman dummy untuk "About" dan "Contact"
function AboutPage() {
  return (
    <Section>
      <h2>About This Project</h2>
      <p>
        Project ini adalah sebuah Ujian Tengah Semester untuk mata kuliah Design
        System. Tujuannya adalah membangun komponen web yang konsisten, modular,
        dan reusable menggunakan Next.js dan Styled Components.
      </p>
      <br />
      <p>
        Saya telah memodifikasi proyek ini dengan tema visual baru yang terinspirasi
        dari UI Apple, menggunakan palet warna biru yang bersih dan tipografi
        modern (GeistSans).
      </p>
    </Section>
  )
}

function ContactPage() {
  return (
    <Section>
      <h2>Contact Me</h2>
      <p>
        Anda dapat menghubungi saya melalui platform berikut:
      </p>
      <ul style={{ listStyle: "disc", marginLeft: "20px", marginTop: "10px" }}>
        <li>Email: m.alfin.rahmadani@example.com</li>
        <li>LinkedIn: linkedin.com/in/malfinr</li>
        <li>GitHub: github.com/malfinr</li>
      </ul>
    </Section>
  )
}

export default function Page() {
  // 1. State default diubah ke "Home"
  const [selectedComponent, setSelectedComponent] = useState("Home")

  // 2. Fungsi ini (handleSelect) adalah "perintah"
  const handleSelect = (componentName) => {
    setSelectedComponent(componentName)
  }

  return (
    <LayoutWrapper>
      {/* Sidebar */}
      <SidebarArea>
        {/* 3. Sidebar diberi "perintah" onSelect */}
        <Sidebar onSelect={handleSelect} />
      </SidebarArea>

      {/* Header */}
      <HeaderArea>
        {/* 4. Header JUGA diberi "perintah" onSelect */}
        <Header onSelect={handleSelect} />
      </HeaderArea>

      {/* Main Content */}
      <MainArea>
        {/* 5. Logika untuk menampilkan Halaman berdasarkan state */}

        {selectedComponent === "Home" && (
          <>
            <Section>
              <h2>Selamat Datang di Design System Saya</h2>
              <p>
                Ini adalah halaman utama. Silakan pilih komponen di sidebar
                untuk melihat variasinya, atau navigasi ke halaman lain
                melalui header.
              </p>
            </Section>
            <Section>
              <h2>🎨 Button Components</h2>
              <ButtonShowcase />
            </Section>
          </>
        )}

        {selectedComponent === "About" && <AboutPage />}

        {selectedComponent === "Contact" && <ContactPage />}

        {selectedComponent === "Button" && (
          <Section>
            <h2>🎨 Button Components</h2>
            <ButtonShowcase />
          </Section>
        )}

        {selectedComponent === "Card" && (
          <Section>
            <h2>🃏 Card Components</h2>
            <CardShowcase />
          </Section>
        )}

        {selectedComponent === "Header" && (
          <Section>
            <h2>🧭 Header Components</h2>
            <HeaderShowcase />
          </Section>
        )}

        {selectedComponent === "Footer" && (
          <Section>
            <h2>🦶 Footer Components</h2>
            <FooterShowcase />
          </Section>
        )}

        {selectedComponent === "Sidebar" && (
          <Section>
            <h2>📚 Sidebar Components</h2>
            <SidebarShowcase />
          </Section>
        )}
      </MainArea>

      {/* Footer */}
      <FooterArea>
        <Footer />
      </FooterArea>
    </LayoutWrapper>
  )
}