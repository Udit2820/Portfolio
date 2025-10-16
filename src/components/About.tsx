import { motion } from 'framer-motion'
import { Code2, Database, Cpu } from 'lucide-react'
import img from '../411835090_229333170192168_8420316742299285946_n.jpg'; /* top of file */


export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="glass rounded-2xl p-8">
        <div className="grid md:grid-cols-[200px,1fr] gap-8 items-start">
        <img src={img} alt="Udit Pratap Singh" className="w-48 h-48 rounded-2xl bg-gradient-to-br from-neon-purple/30 to-neon-cyan/30 border border-white/10 object-cover" />

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">About Me</h2>
            <p className="text-white/70">I’m Udit Pratap Singh, a Software Developer passionate about React, TypeScript, and building data-driven experiences. I enjoy crafting clean UIs, integrating analytics (GTM/GA), and shipping performant, accessible apps.</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: <Code2 />, label: 'Frontend', desc: 'React, JavaScript, Tailwind, HTML, CSS, Redux, Redux Toolkit, React Router' },
                { icon: <Database />, label: 'Backend', desc: 'Node, REST, MongoDB, Express, JWT,' },
                { icon: <Cpu />, label: 'Data Analyst', desc: 'Google Analytics, Google Tag Manager, BigQuery SQL' },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4">
                  <div className="text-neon-purple mb-2">{s.icon}</div>
                  <div className="font-medium">{s.label}</div>
                  <div className="text-sm text-white/60">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}


