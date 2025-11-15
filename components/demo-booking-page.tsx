'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AIInsightsPanel from '@/components/ai-insights-panel'

interface DemoBooking {
  id: string
  topic: string
  date: string
  time: string
  room: string
  studentsExpected: number
  status: 'scheduled' | 'completed' | 'cancelled'
  createdDate: string
}

export default function DemoBookingPage() {
  const [demos, setDemos] = useState<DemoBooking[]>([])
  const [showForm, setShowForm] = useState(false)
  const [subjects, setSubjects] = useState<string[]>([])
  const [formData, setFormData] = useState({
    topic: '',
    date: '',
    time: '',
    room: '',
    studentsExpected: '',
  })

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('demos') || '[]')
    setDemos(saved)

    const savedSubjects = JSON.parse(localStorage.getItem('subjects') || '[]')
    setSubjects(savedSubjects.map((s: any) => s.name))
  }, [])

  const handleAddDemo = () => {
    if (!formData.topic || !formData.date || !formData.time || !formData.room || !formData.studentsExpected) return

    const newDemo: DemoBooking = {
      id: Date.now().toString(),
      topic: formData.topic,
      date: formData.date,
      time: formData.time,
      room: formData.room,
      studentsExpected: parseInt(formData.studentsExpected),
      status: 'scheduled',
      createdDate: new Date().toLocaleDateString(),
    }

    const updated = [...demos, newDemo]
    setDemos(updated)
    localStorage.setItem('demos', JSON.stringify(updated))
    setFormData({ topic: '', date: '', time: '', room: '', studentsExpected: '' })
    setShowForm(false)
  }

  const handleChangeStatus = (id: string, status: 'scheduled' | 'completed' | 'cancelled') => {
    const updated = demos.map(d => d.id === id ? { ...d, status } : d)
    setDemos(updated)
    localStorage.setItem('demos', JSON.stringify(updated))
  }

  const statusColors: Record<string, string> = {
    scheduled: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Demo Bookings</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary">
          {showForm ? 'Cancel' : 'Book Demo'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Topic</label>
                <Input
                  placeholder="Demo topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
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
                <label className="text-sm font-medium">Time</label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Room</label>
                <Input
                  placeholder="Room number"
                  value={formData.room}
                  onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium">Expected Students</label>
                <Input
                  type="number"
                  placeholder="Number of students"
                  value={formData.studentsExpected}
                  onChange={(e) => setFormData({ ...formData, studentsExpected: e.target.value })}
                />
              </div>
              <Button onClick={handleAddDemo} className="col-span-2 bg-primary">
                Schedule Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {subjects.length > 0 && (
        <AIInsightsPanel
          title="AI Booking Recommendations"
          analysisType="booking"
          data={{
            subjects,
            bookingHistory: demos.slice(-5),
          }}
          disabled={demos.length === 0}
        />
      )}

      <div className="space-y-4">
        {demos.map((demo) => (
          <Card key={demo.id}>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{demo.topic}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    📅 {demo.date} at {demo.time} • 🏠 Room {demo.room}
                  </p>
                  <p className="text-sm text-muted-foreground">👥 {demo.studentsExpected} students expected</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[demo.status]}`}>
                    {demo.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                {demo.status === 'scheduled' && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleChangeStatus(demo.id, 'completed')}
                    >
                      Mark Complete
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive"
                      onClick={() => handleChangeStatus(demo.id, 'cancelled')}
                    >
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {demos.length === 0 && !showForm && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No demo bookings yet</p>
        </div>
      )}
    </div>
  )
}
