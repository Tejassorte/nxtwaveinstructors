'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AIInsightsPanel from '@/components/ai-insights-panel'

interface AttendanceRecord {
  id: string
  studentName: string
  studentId: string
  date: string
  status: 'present' | 'absent' | 'late'
  subject: string
  time: string
}

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [showForm, setShowForm] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'present' as const,
    subject: '',
    time: '',
  })

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('attendance') || '[]')
    setAttendance(saved)
  }, [])

  const handleAddAttendance = () => {
    if (!formData.studentName || !formData.studentId || !formData.subject) return

    const newRecord: AttendanceRecord = {
      id: Date.now().toString(),
      studentName: formData.studentName,
      studentId: formData.studentId,
      date: formData.date,
      status: formData.status,
      subject: formData.subject,
      time: formData.time || new Date().toLocaleTimeString(),
    }

    const updated = [...attendance, newRecord]
    setAttendance(updated)
    localStorage.setItem('attendance', JSON.stringify(updated))
    setFormData({
      studentName: '',
      studentId: '',
      date: new Date().toISOString().split('T')[0],
      status: 'present',
      subject: '',
      time: '',
    })
    setShowForm(false)
  }

  const statusColors: Record<string, string> = {
    present: 'bg-green-100 text-green-800',
    absent: 'bg-red-100 text-red-800',
    late: 'bg-yellow-100 text-yellow-800',
  }

  const today = new Date().toISOString().split('T')[0]
  const todayAttendance = attendance.filter(a => a.date === today)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Attendance Tracking</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary">
          {showForm ? 'Cancel' : 'Mark Attendance'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Student Name</label>
                <Input
                  placeholder="Student name"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Student ID</label>
                <Input
                  placeholder="Student ID"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Subject</label>
                <Input
                  placeholder="Subject name"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Date</label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm"
                >
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Time</label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
              <Button onClick={handleAddAttendance} className="col-span-2 bg-primary">
                Mark Attendance
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Present Today</p>
          <p className="text-2xl font-bold text-green-700">{todayAttendance.filter(a => a.status === 'present').length}</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Absent Today</p>
          <p className="text-2xl font-bold text-red-700">{todayAttendance.filter(a => a.status === 'absent').length}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Late Today</p>
          <p className="text-2xl font-bold text-yellow-700">{todayAttendance.filter(a => a.status === 'late').length}</p>
        </div>
      </div>

      {/* AI insights for attendance analysis */}
      {selectedStudent && (
        <AIInsightsPanel
          title="AI Attendance Insights"
          analysisType="attendance"
          data={{
            studentId: selectedStudent,
            attendance: attendance.filter(a => a.studentId === selectedStudent),
          }}
        />
      )}

      <div className="space-y-2 max-h-96 overflow-auto">
        {attendance.map((record) => (
          <Card
            key={record.id}
            className="mb-2 cursor-pointer hover:border-primary transition-colors"
            onClick={() => setSelectedStudent(record.studentId)}
          >
            <CardContent className="py-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-semibold">{record.studentName}</p>
                  <p className="text-sm text-muted-foreground">ID: {record.studentId} | {record.subject}</p>
                  <p className="text-xs text-muted-foreground">{record.date} at {record.time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[record.status]}`}>
                  {record.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {attendance.length === 0 && !showForm && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No attendance records yet</p>
        </div>
      )}
    </div>
  )
}
