'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import AIInsightsPanel from '@/components/ai-insights-panel'

interface ReportMetrics {
  totalSubjects: number
  totalDemos: number
  demoCompletionRate: number
  averageAttendance: number
  totalStudentsTracked: number
  roomUtilization: number
}

export default function ReportsPage() {
  const [metrics, setMetrics] = useState<ReportMetrics>({
    totalSubjects: 0,
    totalDemos: 0,
    demoCompletionRate: 0,
    averageAttendance: 0,
    totalStudentsTracked: 0,
    roomUtilization: 0,
  })

  useEffect(() => {
    const subjects = JSON.parse(localStorage.getItem('subjects') || '[]')
    const demos = JSON.parse(localStorage.getItem('demos') || '[]')
    const attendance = JSON.parse(localStorage.getItem('attendance') || '[]')
    const rooms = JSON.parse(localStorage.getItem('rooms') || '[]')

    const completedDemos = demos.filter((d: any) => d.status === 'completed').length
    const completionRate = demos.length > 0 ? ((completedDemos / demos.length) * 100).toFixed(1) : '0'
    
    const attendanceRecords = attendance.length
    const uniqueStudents = new Set(attendance.map((a: any) => a.studentId)).size
    const presentRecords = attendance.filter((a: any) => a.status === 'present').length
    const avgAttendance = attendanceRecords > 0 ? ((presentRecords / attendanceRecords) * 100).toFixed(1) : '0'

    const occupiedRooms = rooms.filter((r: any) => r.status === 'occupied').length
    const utilization = rooms.length > 0 ? ((occupiedRooms / rooms.length) * 100).toFixed(1) : '0'

    setMetrics({
      totalSubjects: subjects.length,
      totalDemos: demos.length,
      demoCompletionRate: parseFloat(completionRate),
      averageAttendance: parseFloat(avgAttendance),
      totalStudentsTracked: uniqueStudents,
      roomUtilization: parseFloat(utilization),
    })
  }, [])

  const handleExportReport = () => {
    const report = {
      generatedAt: new Date().toLocaleString(),
      metrics,
    }
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(report, null, 2)))
    element.setAttribute('download', `nxtwave-report-${new Date().toISOString().split('T')[0]}.json`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Reports & Analytics</h2>
        <Button onClick={handleExportReport} className="bg-primary">
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ReportCard
          title="Total Subjects"
          value={metrics.totalSubjects}
          description="Active subjects"
          icon="📚"
        />
        <ReportCard
          title="Total Demos"
          value={metrics.totalDemos}
          description="Scheduled demos"
          icon="📅"
        />
        <ReportCard
          title="Demo Completion"
          value={`${metrics.demoCompletionRate}%`}
          description="Completion rate"
          icon="✅"
        />
        <ReportCard
          title="Attendance Rate"
          value={`${metrics.averageAttendance}%`}
          description="Average attendance"
          icon="👥"
        />
        <ReportCard
          title="Students Tracked"
          value={metrics.totalStudentsTracked}
          description="Unique students"
          icon="👨‍🎓"
        />
        <ReportCard
          title="Room Utilization"
          value={`${metrics.roomUtilization}%`}
          description="Occupied rooms"
          icon="🏠"
        />
      </div>

      <AIInsightsPanel
        title="AI Report Analysis"
        analysisType="report"
        data={{
          type: 'comprehensive',
          stats: metrics,
        }}
      />

      <Card>
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InsightItem
            label="Most Active Subject"
            value={metrics.totalSubjects > 0 ? `${metrics.totalSubjects} subject(s) in system` : 'No data'}
          />
          <InsightItem
            label="Demo Progress"
            value={`${metrics.demoCompletionRate}% demos completed`}
          />
          <InsightItem
            label="Attendance Summary"
            value={`${metrics.averageAttendance}% average attendance rate`}
          />
          <InsightItem
            label="Room Status"
            value={`${metrics.roomUtilization}% rooms currently in use`}
          />
        </CardContent>
      </Card>
    </div>
  )
}

function ReportCard({ title, value, description, icon }: {
  title: string
  value: string | number
  description: string
  icon: string
}) {
  return (
    <Card className="hover:border-primary transition-colors">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-muted-foreground text-sm">{title}</p>
            <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </div>
          <span className="text-3xl">{icon}</span>
        </div>
      </CardContent>
    </Card>
  )
}

function InsightItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center p-3 bg-card rounded border border-border">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span className="text-sm text-primary font-semibold">{value}</span>
    </div>
  )
}
