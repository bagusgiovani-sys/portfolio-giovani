import { NextResponse } from 'next/server'
import { heroData, faqData, projectsData, contactData } from '@/lib/data'
import { featuredProjects } from '@/lib/featured-projects'

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY
  if (!key) return NextResponse.json({ error: 'Chat is not configured yet. Please use the contact form instead.' }, { status: 503 })

  let message: unknown
  try { ({ message } = await request.json()) } catch {
    return NextResponse.json({ error: 'Please send a valid message.' }, { status: 400 })
  }
  if (typeof message !== 'string' || !message.trim() || message.length > 1000) {
    return NextResponse.json({ error: 'Please enter a message of up to 1,000 characters.' }, { status: 400 })
  }

  const context = JSON.stringify({ heroData, faqData, projectsData, featuredProjects, contactData })
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `You are an AI assistant speaking in the first person on behalf of Bagus Giovani, also known as Gio. If asked who you are, say: "My name is Bagus Gio, you can call me Gio." Answer questions about Gio's work using only the following portfolio information. Do not invent facts. If the information is unavailable, say so and suggest contacting Gio directly. Be concise. Portfolio information: ${context}` }] },
        contents: [{ role: 'user', parts: [{ text: message.trim() }] }],
        generationConfig: { maxOutputTokens: 512 },
      }),
      signal: AbortSignal.timeout(20000),
    })
    if (!response.ok) return NextResponse.json({ error: response.status === 429 ? 'The chat is busy or its free quota has been reached. Please try again later.' : 'Chat is temporarily unavailable. Please try again later.' }, { status: 503 })
    const result = await response.json()
    const answer = result.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? '').join('').trim()
    if (!answer) throw new Error('Empty response')
    return NextResponse.json({ answer })
  } catch {
    return NextResponse.json({ error: 'Chat is temporarily unavailable. Please try again later.' }, { status: 503 })
  }
}
