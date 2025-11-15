import { generateText } from 'ai'

export async function POST(req: Request) {
  try {
    const { subjects, bookingHistory } = await req.json()

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      prompt: `Based on the following subjects and booking history, recommend the best time and subject for the next demo booking:\n\nSubjects: ${subjects.join(', ')}\n\nRecent bookings: ${bookingHistory.map((b: any) => `${b.subject} on ${b.date}`).join(', ')}\n\nProvide specific recommendations.`,
    })

    return Response.json({ recommendation: text })
  } catch (error) {
    console.error('Recommendation error:', error)
    return Response.json({ recommendation: 'Recommendations unavailable.' })
  }
}
