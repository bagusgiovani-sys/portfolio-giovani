'use client'
import { usePortfolioTheme } from '@/components/layout/PortfolioTheme'
import RetroExperience from '@/components/sections/RetroExperience'
export default function ThemeContent({ children }: { children: React.ReactNode }) {
  return usePortfolioTheme() === 'retro' ? <RetroExperience /> : children
}
