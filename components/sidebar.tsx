'use client'

import { Button } from '@/components/ui/button'

type Page = 'dashboard' | 'subjects' | 'demos' | 'rooms' | 'attendance' | 'reports'

interface SidebarProps {
  currentPage: Page
  onPageChange: (page: Page) => void
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'subjects', label: 'Subjects', icon: '📚' },
    { id: 'demos', label: 'Demo Bookings', icon: '📅' },
    { id: 'rooms', label: 'Rooms', icon: '🏠' },
    { id: 'attendance', label: 'Attendance', icon: '✅' },
    { id: 'reports', label: 'Reports', icon: '📈' },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border h-screen sticky top-0 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-sidebar-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center font-bold">
            NW
          </div>
          <div>
            <p className="font-bold text-sidebar-foreground">NxtWave</p>
            <p className="text-xs text-sidebar-foreground/60">Instructor Ops</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-auto px-2 py-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            onClick={() => onPageChange(item.id as Page)}
            variant={currentPage === item.id ? 'default' : 'ghost'}
            className={`w-full justify-start gap-3 h-10 ${
              currentPage === item.id
                ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90'
                : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-4 flex-shrink-0">
        <div className="bg-sidebar-accent/10 rounded-lg p-3 text-xs">
          <p className="text-sidebar-foreground/80 font-medium">Version 1.0</p>
          <p className="text-sidebar-foreground/60 mt-1">NxtWave MVP</p>
        </div>
      </div>
    </aside>
  )
}
