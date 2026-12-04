'use client'
import { usePortfolioTheme } from '@/components/layout/PortfolioTheme'
import RetroExperience from '@/components/sections/RetroExperience'
import ComingSoonStyle from '@/components/sections/ComingSoonStyle'
export default function ThemeContent({ children }: { children: React.ReactNode }) {
  const theme = usePortfolioTheme()
  return theme === 'retro' ? <RetroExperience /> : theme === 'cosmic' || theme === 'pixelazed' ? <ComingSoonStyle theme={theme} /> : children
}
