'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Room {
  id: string
  roomNumber: string
  capacity: number
  floor: string
  equipment: string[]
  status: 'available' | 'occupied'
  lastUpdated: string
}

export default function RoomManagementPage() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    roomNumber: '',
    capacity: '',
    floor: '',
    equipment: '',
  })

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('rooms') || '[]')
    if (saved.length === 0) {
      const defaultRooms: Room[] = [
        {
          id: '1',
          roomNumber: 'A101',
          capacity: 30,
          floor: '1',
          equipment: ['Projector', 'Whiteboard', 'Speakers'],
          status: 'available',
          lastUpdated: new Date().toLocaleDateString(),
        },
        {
          id: '2',
          roomNumber: 'A102',
          capacity: 40,
          floor: '1',
          equipment: ['Projector', 'Smart Board', 'AC'],
          status: 'available',
          lastUpdated: new Date().toLocaleDateString(),
        },
        {
          id: '3',
          roomNumber: 'B201',
          capacity: 20,
          floor: '2',
          equipment: ['Projector', 'Whiteboard'],
          status: 'occupied',
          lastUpdated: new Date().toLocaleDateString(),
        },
      ]
      localStorage.setItem('rooms', JSON.stringify(defaultRooms))
      setRooms(defaultRooms)
    } else {
      setRooms(saved)
    }
  }, [])

  const handleAddRoom = () => {
    if (!formData.roomNumber || !formData.capacity || !formData.floor) return

    const newRoom: Room = {
      id: Date.now().toString(),
      roomNumber: formData.roomNumber,
      capacity: parseInt(formData.capacity),
      floor: formData.floor,
      equipment: formData.equipment ? formData.equipment.split(',').map(e => e.trim()) : [],
      status: 'available',
      lastUpdated: new Date().toLocaleDateString(),
    }

    const updated = [...rooms, newRoom]
    setRooms(updated)
    localStorage.setItem('rooms', JSON.stringify(updated))
    setFormData({ roomNumber: '', capacity: '', floor: '', equipment: '' })
    setShowForm(false)
  }

  const handleToggleStatus = (id: string) => {
    const updated = rooms.map(r =>
      r.id === id ? { ...r, status: r.status === 'available' ? 'occupied' : 'available' } : r
    )
    setRooms(updated)
    localStorage.setItem('rooms', JSON.stringify(updated))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Room Management</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary">
          {showForm ? 'Cancel' : 'Add Room'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Room Number</label>
                <Input
                  placeholder="e.g., A101"
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Capacity</label>
                <Input
                  type="number"
                  placeholder="Number of seats"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium">Floor</label>
                <Input
                  placeholder="Floor number"
                  value={formData.floor}
                  onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium">Equipment (comma separated)</label>
                <Input
                  placeholder="e.g., Projector, Whiteboard, AC"
                  value={formData.equipment}
                  onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                />
              </div>
              <Button onClick={handleAddRoom} className="col-span-2 bg-primary">
                Add Room
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rooms.map((room) => (
          <Card key={room.id} className="hover:border-primary transition-colors">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{room.roomNumber}</CardTitle>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  room.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {room.status}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Capacity</p>
                <p className="font-semibold">{room.capacity} seats</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Floor</p>
                <p className="font-semibold">{room.floor}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Equipment</p>
                <div className="flex flex-wrap gap-1">
                  {room.equipment.map((equip, idx) => (
                    <span key={idx} className="bg-muted text-xs px-2 py-1 rounded">
                      {equip}
                    </span>
                  ))}
                </div>
              </div>
              <Button
                onClick={() => handleToggleStatus(room.id)}
                variant="outline"
                size="sm"
                className="w-full"
              >
                Toggle Status
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
