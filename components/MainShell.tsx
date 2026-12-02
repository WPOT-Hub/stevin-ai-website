'use client'

import UspBalk from './UspBalk'

// Top-padding compenseert de fixed Header (72px) op alle routes.
export default function MainShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="shell-main flex-1 pt-[72px]">
      <UspBalk />
      {children}
    </main>
  )
}
