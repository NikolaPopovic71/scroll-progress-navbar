import ScrollNavbar from './components/ScrollNavbar/ScrollNavbar'

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work' },
  { label: 'Blog',     href: '#blog' },
  { label: 'Contact',  href: '#contact' },
]

// Generate dummy sections to make the page scrollable
const SECTIONS = ['Home', 'Services', 'Work', 'Blog', 'Contact']

export default function App() {
  return (
    <>
      <ScrollNavbar
        logo="ponITech"
        links={NAV_LINKS}
        ctaLabel="Get in touch"
        ctaHref="#contact"
        accentColor="#1D9E75"
        showProgressBar={true}
      />

      <main style={{ padding: '0 2rem' }}>
        {SECTIONS.map((name, i) => (
          <section
            key={name}
            id={name.toLowerCase()}
            style={{
              minHeight: '80vh',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              maxWidth: '640px',
              margin: '0 auto',
              borderBottom: '1px solid #eee',
            }}
          >
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#111' }}>
              Section {i + 1} — {name}
            </h2>
            <p style={{ color: '#555', lineHeight: 1.7 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
              euismod, nisi vel consectetur interdum, nisl nunc egestas nunc, vitae
              tincidunt nisl nunc euismod nunc.
            </p>
          </section>
        ))}
      </main>
    </>
  )
}