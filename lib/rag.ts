import { supabase } from './supabase'
import { getEmbedding } from './mistral'

export async function ragSearch(
  question: string,
  conversationHistory: string
): Promise<{ context: string, sources: string[] }> {
  
  const queryWithContext = conversationHistory 
    ? `${conversationHistory}\n\nHuidige vraag: ${question}`
    : question

  const embedding = await getEmbedding(queryWithContext)

  const { data: chunks, error } = await supabase.rpc('match_documents', {
    query_embedding: embedding,
    match_threshold: 0.75,
    match_count: 6
  })

  if (error) throw error
  if (!chunks || chunks.length === 0) return { context: '', sources: [] }

  const irrelevantPatterns = [
    'thema', 'nieuws', 'activiteiten', 'evenementen', 
    'kalender', 'agenda', 'cookies', 'privacy'
  ]

  const filteredChunks = chunks.filter((c: any) => 
    !irrelevantPatterns.some(pattern => c.url.toLowerCase().includes(pattern))
  )

  if (filteredChunks.length === 0) return { context: '', sources: [] }

  const context = filteredChunks.map((c: any) => c.content).join('\n\n')
  const sources = [...new Set(filteredChunks.map((c: any) => c.url))] as string[]

  return { context, sources }
}