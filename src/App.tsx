import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Section from './components/Section'

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <main className="space-y-24">
        <Section id="home"><Hero /></Section>
        <Section id="about"><About /></Section>
        <Section id="projects"><Projects /></Section>
        <Section id="experience"><Experience /></Section>
        <Section id="contact"><Contact /></Section>
      </main>
    </div>
  )
}

export default App
