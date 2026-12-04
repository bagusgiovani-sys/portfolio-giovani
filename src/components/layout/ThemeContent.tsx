'use client'
import { usePortfolioTheme } from '@/components/layout/PortfolioTheme'
import RetroExperience from '@/components/sections/RetroExperience'
import CosmicExperience from '@/components/sections/CosmicExperience'
export default function ThemeContent({ children }: { children: React.ReactNode }) {
  const theme = usePortfolioTheme()
  return theme === 'retro' ? <RetroExperience /> : theme === 'cosmic' ? <CosmicExperience /> : children
}
