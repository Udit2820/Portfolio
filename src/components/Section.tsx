import { motion } from 'framer-motion'

type Props = {
  id: string
  children: React.ReactNode
}

export default function Section({ id, children }: Props) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="scroll-mt-24"
    >
      {children}
    </motion.section>
  )
}


