'use client'
import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { itemVariant } from './animated'

export function Card({ children, className = '' }: { children: ReactNode, className?: string }) {
  return (
    <motion.div variants={itemVariant} className={`card ${className}`}>
      {children}
    </motion.div>
  )
}
