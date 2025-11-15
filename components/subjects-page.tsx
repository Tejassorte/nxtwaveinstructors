'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Subject {
  id: string
  name: string
  code: string
  instructor: string
  studentsCount: number
  createdDate: string
}

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', code: '' })

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('subjects') || '[]')
    setSubjects(saved)
  }, [])

  const handleAddSubject = () => {
    if (!formData.name || !formData.code) return

    const newSubject: Subject = {
      id: Date.now().toString(),
      name: formData.name,
      code: formData.code,
      instructor: localStorage.getItem('instructor') ? JSON.parse(localStorage.getItem('instructor')!).email : 'Unknown',
      studentsCount: 0,
      createdDate: new Date().toLocaleDateString(),
    }

    const updated = [...subjects, newSubject]
    setSubjects(updated)
    localStorage.setItem('subjects', JSON.stringify(updated))
    setFormData({ name: '', code: '' })
    setShowForm(false)
  }

  const handleDeleteSubject = (id: string) => {
    const updated = subjects.filter(s => s.id !== id)
    setSubjects(updated)
    localStorage.setItem('subjects', JSON.stringify(updated))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Your Subjects</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary">
          {showForm ? 'Cancel' : 'Add Subject'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Subject Name</label>
                <Input
                  placeholder="e.g., Java Programming"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Subject Code</label>
                <Input
                  placeholder="e.g., CSE101"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                />
              </div>
              <Button onClick={handleAddSubject} className="w-full bg-primary">
                Add Subject
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Card key={subject.id} className="hover:border-primary transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{subject.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Code</p>
                <p className="font-mono font-semibold">{subject.code}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Students Enrolled</p>
                <p className="font-semibold">{subject.studentsCount}</p>
              </div>
              <div className="flex gap-2 pt-3">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button
                  onClick={() => handleDeleteSubject(subject.id)}
                  variant="outline"
                  size="sm"
                  className="flex-1 text-destructive"
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {subjects.length === 0 && !showForm && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No subjects added yet</p>
        </div>
      )}
    </div>
  )
}
