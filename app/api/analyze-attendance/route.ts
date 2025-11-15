import { generateText } from 'ai'

export async function POST(req: Request) {
  try {
    const { attendance, studentId } = await req.json()

    const attendanceText = attendance
      .map((a: any) => `${a.date}: ${a.status}`)
      .join('\n')

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      prompt: `Analyze this student's attendance pattern and provide brief insights:\n${attendanceText}\n\nProvide 2-3 actionable insights about their attendance.`,
    })

    return Response.json({ insights: text })
  } catch (error) {
    console.error('AI Analysis error:', error)
    return Response.json({ insights: 'Unable to generate insights at this time.' })
  }
}
