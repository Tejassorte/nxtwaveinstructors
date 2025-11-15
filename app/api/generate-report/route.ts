import { generateText } from 'ai'

export async function POST(req: Request) {
  try {
    const { stats, type } = await req.json()

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      prompt: `Generate a professional ${type} report summary based on these stats:\n${JSON.stringify(stats)}\n\nProvide actionable recommendations and key takeaways.`,
    })

    return Response.json({ report: text })
  } catch (error) {
    console.error('Report generation error:', error)
    return Response.json({ report: 'Report generation unavailable.' })
  }
}
