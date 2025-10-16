import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { useMemo } from 'react'

function Ring({ radius = 1, speed = 0.2, color = '#7a5cff', label }: { radius?: number; speed?: number; color?: string; label?: string }) {
  let group: THREE.Group
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group) group.rotation.z = t * speed
  })
  return (
    <group ref={(r) => { if (r) group = r }}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.005, 16, 200]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
      {/* small markers */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[Math.cos((i / 6) * Math.PI * 2) * radius, 0, Math.sin((i / 6) * Math.PI * 2) * radius]}>
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      {label && (
        <mesh position={[radius + 0.15, 0, 0]}>
          <planeGeometry args={[0.7, 0.18]} />
          <meshBasicMaterial color={'#0f0f1a'} opacity={0.6} transparent />
        </mesh>
      )}
    </group>
  )
}

function Laptop() {
  let group: THREE.Group
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group) {
      group.rotation.y = Math.sin(t * 0.3) * 0.15
      group.position.y = Math.sin(t * 0.6) * 0.05
    }
  })

  const codeTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 640
    const ctx = canvas.getContext('2d')!
    // Background
    ctx.fillStyle = '#0b0b12'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    // Header bar
    ctx.fillStyle = '#111827'
    ctx.fillRect(0, 0, canvas.width, 42)
    ctx.fillStyle = '#6b7280'
    ctx.beginPath(); ctx.arc(26, 21, 6, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#9ca3af'
    ctx.beginPath(); ctx.arc(50, 21, 6, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#d1d5db'
    ctx.beginPath(); ctx.arc(74, 21, 6, 0, Math.PI * 2); ctx.fill()

    // Code
    ctx.font = '24px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
    const lines = [
      'import express from "express"',
      'import jwt from "jsonwebtoken"',
      '',
      'const app = express()',
      'app.post("/login", async (req, res) => {',
      '  // TODO: validate user',
      '  const token = jwt.sign({ id: user.id }, SECRET)',
      '  res.json({ token })',
      '})',
      '',
      'app.get("/images", auth(), async (req, res) => {',
      '  const images = await fetchUnsplash(req.query.q)',
      '  res.json(images)',
      '})',
    ]
    let y = 84
    lines.forEach((ln) => {
      if (ln.trim().startsWith('import')) ctx.fillStyle = '#93c5fd'
      else if (ln.trim().startsWith('const') || ln.trim().startsWith('app')) ctx.fillStyle = '#a78bfa'
      else if (ln.includes('jwt') || ln.includes('fetchUnsplash')) ctx.fillStyle = '#34d399'
      else ctx.fillStyle = '#e5e7eb'
      ctx.fillText(ln, 28, y)
      y += 36
    })

    const tex = new THREE.CanvasTexture(canvas)
    tex.anisotropy = 8
    tex.needsUpdate = true
    return tex
  }, [])
  return (
    <group ref={(r) => { if (r) group = r }} position={[-1.1, -0.1, 0]}>
      {/* Base */}
      <mesh rotation={[0, 0, 0]} position={[0, -0.35, 0]}>
        <boxGeometry args={[1.6, 0.05, 1.0]} />
        <meshStandardMaterial color="#1a1a28" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Hinge */}
      <mesh position={[0, -0.175, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.6, 16]} />
        <meshStandardMaterial color="#2a2a3a" />
      </mesh>
      {/* Screen */}
      <group position={[0, 0.25, -0.45]} rotation={[Math.PI * -0.12, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.6, 1.0, 0.06]} />
          <meshStandardMaterial color="#1a1a28" metalness={0.6} roughness={0.4} />
        </mesh>
        {/* Screen panel with code preview texture */}
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.45, 0.85]} />
          <meshBasicMaterial map={codeTexture} toneMapped={false} />
        </mesh>
        {/* Glow */}
        <pointLight position={[0, 0, 0.25]} intensity={1.6} color={'#00f5ff'} distance={3.2} />
      </group>
    </group>
  )
}

export default function Hero() {
  return (
    <div className="relative pt-28">
      <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className="text-white/80"><span className="wave">👋</span>Hi there,</span> <span className="text-neon-purple"> Welcome to my portfolio! I’m Udit Pratap Singh</span>
              <div className="text-xl md:text-2xl text-white/70 mt-2">Software Developer</div>
            </h1>
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="text-white/70 max-w-prose">
          "I code, analyze, and optimize — developing intelligent web experiences that connect technology with data."          </motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            <a href="#projects" className="btn-primary">View My Work</a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-white/60 text-sm">
            {/* TODO: Links -> GitHub: Udit2820 • Email: udit2962@gmail.com */}
          </motion.div>
        </div>
        <div className="h-[420px] md:h-[520px] rounded-2xl glass relative overflow-hidden">
          <Canvas camera={{ position: [0, 0, 4] }}>
            <color attach="background" args={["#0b0b12"]} />
            <ambientLight intensity={0.4} />
            {/* Softer lighting */}
            <pointLight position={[5, 5, 5]} intensity={1.2} color={'#7a5cff'} />
            <Stars radius={80} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
            {/* Concentric Rings Timeline + Laptop Mock */}
            <group position={[0.8, 0, 0]}>
              <Ring radius={0.9} speed={0.12} color="#7a5cff" label="React" />
              <Ring radius={1.25} speed={-0.08} color="#00f5ff" label="TypeScript" />
              <Ring radius={1.6} speed={0.05} color="#b197fc" label="GTM/GA" />
            </group>
            <Laptop />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
          </Canvas>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-neon-purple/20 to-neon-cyan/10" />
        </div>
      </div>
    </div>
  )
}


