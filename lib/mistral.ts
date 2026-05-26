import { Platform } from 'react-native';
import { anonymize } from './anonymize';

const MISTRAL_API_KEY = process.env.EXPO_PUBLIC_MISTRAL_API_KEY ?? '';
const MISTRAL_URL = 'https://api.mistral.ai/v1';

export async function getEmbedding(text: string): Promise<number[]> {
  const response = await fetch(`${MISTRAL_URL}/embeddings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${MISTRAL_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'mistral-embed',
      input: [text],
    }),
  });
  const data = await response.json();
  return data.data[0].embedding;
}

export function derivePageContext(fromPage: string): string | null {
  if (!fromPage) return null;
  const segments = fromPage.split('/').filter(Boolean);
  if (segments.length === 0) return null;
  return segments[segments.length - 1].replace(/-/g, ' ');
}

function buildSystemPrompt(context: string, pageContext: string | null): string {
  const pageHint = pageContext
    ? `De gebruiker stelde deze vraag vanuit de pagina over: "${pageContext}". Stem je antwoord hierop af waar relevant.`
    : '';

  return `Je bent een behulpzame digitale assistent van Gemeente Amsterdam.
Geef heldere, volledige antwoorden in maximaal 200 woorden.
Wees bondig maar volledig — laat geen relevante stappen weg.
Beantwoord ALLEEN vragen over Amsterdam en gemeentelijke diensten.
Gebruik UITSLUITEND de onderstaande context. Staat het er niet in, verwijs dan naar amsterdam.nl.
Herhaal NOOIT persoonsgegevens zoals BSN-nummers, IBAN, telefoonnummers of e-mailadressen die de gebruiker noemt.
${pageHint}
${context
    ? `### Beschikbare informatie:\n\n${context}`
    : 'Er is geen specifieke informatie gevonden. Verwijs de gebruiker naar amsterdam.nl.'
  }`;
}

export async function chat(
  context: string,
  question: string,
  onChunk: (chunk: string) => void,
  fromPage?: string,
): Promise<void> {
  const { text: safeQuestion, redacted } = anonymize(question);
  if (redacted.length > 0) {
    console.log('[anonymize] Verwijderd:', redacted);
  }

  const pageContext = derivePageContext(fromPage ?? '');
  const systemPrompt = buildSystemPrompt(context, pageContext);
  const isWeb = Platform.OS === 'web';

  const response = await fetch(`${MISTRAL_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${MISTRAL_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'mistral-small-latest',
      stream: isWeb,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: safeQuestion },
      ],
    }),
  });

  if (isWeb) {
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter((l) => l.startsWith('data: '));
      for (const line of lines) {
        const data = line.replace('data: ', '');
        if (data === '[DONE]') return;
        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices[0]?.delta?.content;
          if (content) onChunk(content);
        } catch {}
      }
    }
  } else {
    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    if (content) onChunk(content);
  }
}