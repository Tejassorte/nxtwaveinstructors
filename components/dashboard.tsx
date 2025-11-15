'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Sidebar from '@/components/sidebar'
import SubjectsPage from '@/components/subjects-page'
import DemoBookingPage from '@/components/demo-booking-page'
import RoomManagementPage from '@/components/room-management-page'
import AttendancePage from '@/components/attendance-page'
import ReportsPage from '@/components/reports-page'

type Page = 'dashboard' | 'subjects' | 'demos' | 'rooms' | 'attendance' | 'reports'

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [instructor, setInstructor] = useState<any>(null)

  useEffect(() => {
    const instructorData = localStorage.getItem('instructor')
    if (instructorData) {
      setInstructor(JSON.parse(instructorData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('instructor')
    window.location.reload()
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'subjects':
        return <SubjectsPage />
      case 'demos':
        return <DemoBookingPage />
      case 'rooms':
        return <RoomManagementPage />
      case 'attendance':
        return <AttendancePage />
      case 'reports':
        return <ReportsPage />
      default:
        return <DashboardHome instructor={instructor} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 bg-card border-b border-border p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">
            {currentPage === 'dashboard' && 'Dashboard'}
            {currentPage === 'subjects' && 'Subject Management'}
            {currentPage === 'demos' && 'Demo Bookings'}
            {currentPage === 'rooms' && 'Room Management'}
            {currentPage === 'attendance' && 'Attendance Tracking'}
            {currentPage === 'reports' && 'Reports & Analytics'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{instructor?.email}</span>
            <Button onClick={handleLogout} variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>
        <div className="p-6">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}

function DashboardHome({ instructor }: any) {
  const [stats, setStats] = useState({
    totalSubjects: 0,
    upcomingDemos: 0,
    totalRooms: 0,
    attendanceToday: 0,
  })

  useEffect(() => {
    const subjects = JSON.parse(localStorage.getItem('subjects') || '[]')
    const demos = JSON.parse(localStorage.getItem('demos') || '[]')
    const rooms = JSON.parse(localStorage.getItem('rooms') || '[]')
    const attendance = JSON.parse(localStorage.getItem('attendance') || '[]')

    const today = new Date().toISOString().split('T')[0]
    const todayAttendance = attendance.filter((a: any) => a.date === today).length

    setStats({
      totalSubjects: subjects.length,
      upcomingDemos: demos.filter((d: any) => new Date(d.date) > new Date()).length,
      totalRooms: rooms.length,
      attendanceToday: todayAttendance,
    })
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Subjects" value={stats.totalSubjects} icon="📚" />
        <StatCard title="Upcoming Demos" value={stats.upcomingDemos} icon="📅" />
        <StatCard title="Available Rooms" value={stats.totalRooms} icon="🏠" />
        <StatCard title="Attendance Today" value={stats.attendanceToday} icon="✅" />
      </div>
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-4">Welcome Back</h2>
        <p className="text-muted-foreground">
          Welcome to NxtWave Instructor Operations, {instructor?.name}. Use the sidebar to navigate between different modules.
        </p>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon }: { title: string; value: number; icon: string }) {
  return (
    <div className="bg-card rounded-lg border border-border p-6 hover:border-primary transition-colors">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-muted-foreground text-sm">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  )
}
