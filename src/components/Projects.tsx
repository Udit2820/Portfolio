import { motion } from 'framer-motion'

// Import your images here
import InstaFlowImg from '../Screenshot 2025-10-14 150726.png'
import GetInfiniteImagesImg from '../Screenshot 2025-10-14 150808.png'
import KeepNotesImg from '../Screenshot 2025-10-14 150855.png'

const projects = [
  {
    id: 1,
    title: 'InstaFlow',
    stack: ['MERN', 'Redux Toolkit', 'JWT'],
    desc: 'Real-time image sharing for 50+ users with secure JWT auth and notifications.',
    link: 'https://instaflow.onrender.com/',
    link2: 'https://github.com/Udit2820/instaflow',
    image: InstaFlowImg
  },
  {
    id: 2,
    title: 'Get Infinite Images',
    stack: ['ReactJS', 'Unsplash API', 'Redux'],
    desc: 'Generate and search images; fetch author details by username.',
    link: 'https://udit2820.github.io/Get-Infinite-Images/',
    link2: 'https://github.com/Udit2820/get-infinite-images',
    image: GetInfiniteImagesImg
  },
  {
    id: 3,
    title: 'Keep Notes',
    stack: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Notes app supporting create, edit, delete; streamlined productivity.',
    link: 'https://udit2820.github.io/KeepNotes/',
    link2: 'https://github.com/Udit2820/KeepNotes',
    image: KeepNotesImg
  },
]

export default function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="text-2xl font-semibold mb-6">Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="glass rounded-2xl overflow-hidden transition-shadow hover:shadow-glow"
          >
            {/* Image with fallback gradient */}
            <div
              className="h-40 bg-cover bg-center relative"
              style={{
                backgroundImage: p.image
                  ? `url(${p.image})`
                  : 'linear-gradient(to bottom right, rgba(153, 50, 255, 0.3), rgba(0, 255, 255, 0.2))',
              }}
            >
              {/* Optional overlay if you want gradient over image */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/30 to-neon-cyan/20 mix-blend-overlay" />
            </div>

            <div className="p-4 space-y-2">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm text-white/60">{p.stack.join(' • ')}</div>
              <div className="text-sm text-white/65">{(p as any).desc}</div>
              <div className="pt-2">
                <a
                  className="btn-primary"
                  href={(p as any).link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                </a>
              </div>
              <div className="pt-2">
                <a
                  className="btn-primary"
                  href={(p as any).link2}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
