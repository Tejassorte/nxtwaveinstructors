# NxtWave Instructor Operations - API Documentation

## Overview

The NxtWave platform provides three intelligent AI-powered API endpoints for analyzing operations, generating reports, and providing smart recommendations.

**Base URL**: `http://localhost:3000/api` (local development)
**Authentication**: None required (MVP version)
**Response Format**: JSON

---

## API Endpoints

### 1. Analyze Attendance

Analyzes student attendance patterns and provides AI-powered insights and recommendations.

#### Endpoint
\`\`\`
POST /api/analyze-attendance
\`\`\`

#### Request Body
\`\`\`json
{
  "attendance": [
    {
      "date": "2025-01-15",
      "count": 45,
      "total": 50
    },
    {
      "date": "2025-01-16",
      "count": 44,
      "total": 50
    },
    {
      "date": "2025-01-17",
      "count": 48,
      "total": 50
    }
  ],
  "studentName": "Rajesh Kumar"
}
\`\`\`

#### Response (Success - 200)
\`\`\`json
{
  "success": true,
  "data": {
    "analysis": "Rajesh Kumar has demonstrated strong attendance with 89% presence rate...",
    "recommendations": [
      "Maintain current attendance momentum",
      "Consider peer mentoring role given consistent participation",
      "Follow up on Thursday absences"
    ],
    "metrics": {
      "attendance_percentage": 89,
      "trend": "stable",
      "absences": 5
    }
  }
}
\`\`\`

#### Response (Error - 500)
\`\`\`json
{
  "success": false,
  "error": "Failed to analyze attendance"
}
\`\`\`

#### cURL Example
\`\`\`bash
curl -X POST http://localhost:3000/api/analyze-attendance \
  -H "Content-Type: application/json" \
  -d '{
    "attendance": [
      {"date": "2025-01-15", "count": 45, "total": 50}
    ],
    "studentName": "Rajesh Kumar"
  }'
\`\`\`

#### JavaScript Example
\`\`\`javascript
const response = await fetch('/api/analyze-attendance', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    attendance: [
      { date: '2025-01-15', count: 45, total: 50 }
    ],
    studentName: 'Rajesh Kumar'
  })
})

const data = await response.json()
console.log(data.data.analysis)
\`\`\`

---

### 2. Generate Report

Generates comprehensive reports with AI-powered analysis and actionable insights.

#### Endpoint
\`\`\`
POST /api/generate-report
\`\`\`

#### Request Body
\`\`\`json
{
  "type": "monthly",
  "month": "January",
  "data": {
    "totalBookings": 45,
    "completedBookings": 42,
    "cancellations": 3,
    "attendanceRate": "92%",
    "topSubject": "Python Programming"
  }
}
\`\`\`

#### Response (Success - 200)
\`\`\`json
{
  "success": true,
  "data": {
    "report": "Monthly Report for January 2025\n\nOverview:\nThis month saw 45 demo sessions...",
    "insights": [
      "Booking completion rate improved by 5% compared to December",
      "Python Programming is the most popular subject (35% of bookings)",
      "Average attendance rate of 92% indicates strong student engagement"
    ],
    "recommendations": [
      "Consider scheduling additional Python sessions given high demand",
      "Maintain current engagement strategies - they're working",
      "Allocate more resources to high-demand time slots"
    ],
    "exportUrl": "data:application/json;base64,..."
  }
}
\`\`\`

#### Response (Error - 500)
\`\`\`json
{
  "success": false,
  "error": "Failed to generate report"
}
\`\`\`

#### cURL Example
\`\`\`bash
curl -X POST http://localhost:3000/api/generate-report \
  -H "Content-Type: application/json" \
  -d '{
    "type": "monthly",
    "month": "January",
    "data": {
      "totalBookings": 45,
      "completedBookings": 42
    }
  }'
\`\`\`

---

### 3. Recommend Booking

Provides AI-powered recommendations for optimal demo booking times and subjects.

#### Endpoint
\`\`\`
POST /api/recommend-booking
\`\`\`

#### Request Body
\`\`\`json
{
  "subject": "Python Programming",
  "history": [
    {
      "date": "2025-01-10",
      "time": "10:00",
      "success": true,
      "attendees": 45
    },
    {
      "date": "2025-01-12",
      "time": "14:00",
      "success": true,
      "attendees": 48
    },
    {
      "date": "2025-01-14",
      "time": "16:00",
      "success": false,
      "attendees": 20
    }
  ]
}
\`\`\`

#### Response (Success - 200)
\`\`\`json
{
  "success": true,
  "data": {
    "recommendation": "Based on historical data, 10:00 AM is the optimal time for Python Programming demos",
    "reasoning": "Previous bookings at this time have shown 95% success rate with average attendance of 45+ students",
    "timing": {
      "day": "Tuesday",
      "time": "10:00",
      "duration": 90,
      "expectedAttendees": 45
    },
    "alternativeSlots": [
      { "day": "Wednesday", "time": "11:00", "confidence": 85 },
      { "day": "Thursday", "time": "10:30", "confidence": 80 }
    ]
  }
}
\`\`\`

#### Response (Error - 500)
\`\`\`json
{
  "success": false,
  "error": "Failed to generate recommendations"
}
\`\`\`

#### cURL Example
\`\`\`bash
curl -X POST http://localhost:3000/api/recommend-booking \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Python Programming",
    "history": [
      {"date": "2025-01-10", "time": "10:00", "success": true}
    ]
  }'
\`\`\`

---

## Error Handling

### Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 200 | Success | Process response data |
| 400 | Bad Request | Check request format and required fields |
| 500 | Server Error | Retry after a moment or contact support |

### Error Response Format
\`\`\`json
{
  "success": false,
  "error": "Descriptive error message"
}
\`\`\`

### Common Issues

**Issue**: `Invalid request body`
**Solution**: Ensure JSON is valid and all required fields are present

**Issue**: `Cannot read property 'length'`
**Solution**: Verify `attendance` array or `history` array is not empty

**Issue**: `AI service timeout`
**Solution**: The request took too long. Retry after a few seconds.

---

## Rate Limiting

**Current MVP**: No rate limiting enforced
**Future**: Will implement rate limiting of 100 requests/minute per IP

---

## Authentication

**Current MVP**: No authentication required
**Future**: Will implement JWT-based authentication

---

## Integration Examples

### React Component Example
\`\`\`tsx
import { useState } from 'react'

export default function AttendanceAnalysis() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyzeAttendance = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/analyze-attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attendance: [
            { date: '2025-01-15', count: 45, total: 50 }
          ],
          studentName: 'John Doe'
        })
      })

      const data = await response.json()
      if (data.success) {
        setResult(data.data)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button onClick={analyzeAttendance} disabled={loading}>
        {loading ? 'Analyzing...' : 'Analyze'}
      </button>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  )
}
\`\`\`

### Next.js Server Action Example
\`\`\`typescript
'use server'

export async function analyzeAttendanceAction(data: {
  attendance: Array<{ date: string; count: number; total: number }>
  studentName: string
}) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/analyze-attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })

  return response.json()
}
\`\`\`

---

## Testing the APIs

### Using Postman

1. Import collection or create new request
2. Set method to POST
3. Enter endpoint URL
4. Set Content-Type header: `application/json`
5. Add request body from examples above
6. Click Send

### Using Thunder Client (VSCode Extension)

1. Install Thunder Client extension
2. Create new request
3. Set method and URL
4. Add body
5. Send request

### Using CLI
\`\`\`bash
# Install curl or use built-in
curl -X POST http://localhost:3000/api/analyze-attendance \
  -H "Content-Type: application/json" \
  -d '@request.json'
\`\`\`

---

## Performance

### Response Times (Approximate)
- Analyze Attendance: 1-2 seconds
- Generate Report: 2-3 seconds
- Recommend Booking: 1-2 seconds

### Tips for Better Performance
- Keep attendance/history arrays reasonably sized
- Batch requests when possible
- Cache results when appropriate

---

## Future API Endpoints (Roadmap)

- `POST /api/predict-enrollment` - Predict demo enrollment
- `POST /api/optimize-schedule` - Optimize instructor schedule
- `POST /api/detect-anomalies` - Detect unusual patterns
- `GET /api/dashboard-metrics` - Get dashboard KPIs
- `POST /api/export-data` - Export all data

---

## Support

- **Documentation**: See README.md and DETAILED_WORKFLOW.md
- **Issues**: Report on GitHub Issues
- **Questions**: Create GitHub Discussion

---

## Version History

### v1.0.0 (Current)
- Initial release with 3 AI-powered endpoints
- localStorage-based data persistence
- MVP functionality

---

This API is production-ready for the MVP phase and easily extensible for future enhancements.
