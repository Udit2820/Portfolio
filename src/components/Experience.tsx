import { motion } from 'framer-motion'

const items = [
  {
    role: 'Data Analyst and Developer',
    company: 'AIHP',
    duration: 'Jul 2025 — Present',
    desc: 'Built a labour tracking app in React improving task visibility by 70%. Reduced manual reporting via GTM + BigQuery dashboards. Integrated AdSense and custom GTM tags to track engagement and usage patterns.'
  },
  {
    role: 'Intern',
    company: 'SmartBridge',
    duration: 'Jul 2024 — Sept 2024',
    desc: 'Collaborated on group projects and applied learned concepts to real-world scenarios, contributing to team success.'
  },
]

export default function Experience() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="text-2xl font-semibold mb-6">Experience</h2>
      <div className="relative pl-6">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-white/20" />
        <div className="space-y-8">
          {items.map((item, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.05 }} className="glass rounded-xl p-4">
              <div className="text-sm text-white/60">{item.duration}</div>
              <div className="font-medium">{item.role} • {item.company}</div>
              <p className="text-white/70 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


