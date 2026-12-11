import { normalizeForSpeech } from '../src/core/speech/normalize.ts'

const examples = [
  { language: 'en', text: 'The plan costs ₹1,250 per month.' },
  { language: 'te', text: 'దీని ధర ₹1,250.' },
]

for (const { language, text } of examples) {
  const result = normalizeForSpeech(text, language)
  console.log(`${language}: ${result.text}`)
}
