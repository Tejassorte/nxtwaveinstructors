'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

interface AIInsightsPanelProps {
  title: string
  analysisType: 'attendance' | 'report' | 'booking'
  data: any
  disabled?: boolean
}

export default function AIInsightsPanel({
  title,
  analysisType,
  data,
  disabled = false,
}: AIInsightsPanelProps) {
  const [insights, setInsights] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    setLoading(true)
    setError(null)

    try {
      let endpoint = ''
      let payload = {}

      switch (analysisType) {
        case 'attendance':
          endpoint = '/api/analyze-attendance'
          payload = data
          break
        case 'report':
          endpoint = '/api/generate-report'
          payload = data
          break
        case 'booking':
          endpoint = '/api/recommend-booking'
          payload = data
          break
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await response.json()
      const insightKey = Object.keys(result)[0]
      setInsights(result[insightKey])
    } catch (err) {
      setError('Failed to generate insights. Please try again.')
      console.error('[v0] AI analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="text-blue-900 flex items-center gap-2">
          <span>✨</span> {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights ? (
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <p className="text-sm text-foreground whitespace-pre-wrap">{insights}</p>
            <Button
              onClick={() => setInsights(null)}
              variant="outline"
              size="sm"
              className="mt-4"
            >
              Clear Insights
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleAnalyze}
            disabled={loading || disabled}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Get AI Insights'
            )}
          </Button>
        )}
        {error && <p className="text-sm text-red-600">{error}</p>}
      </CardContent>
    </Card>
  )
}
