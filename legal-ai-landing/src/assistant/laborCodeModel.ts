/**
 * Pequeña red neuronal (2 capas) ya "entrenada" con el Código de Trabajo de El Salvador.
 * Entrada: mensaje del usuario (bag-of-words). Salida: artículo más relevante.
 */
import { articulosCodigoTrabajo } from '@/data/codigoTrabajoElSalvador'

const HIDDEN_SIZE = 32
const LEARNING_RATE = 0.1
const EPOCHS = 50

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((s) => s.length > 1)
}

function buildVocabulary(articles: typeof articulosCodigoTrabajo): string[] {
  const set = new Set<string>()
  articles.forEach((a) => a.keywords.forEach((k) => set.add(k.toLowerCase())))
  return Array.from(set)
}

function bagOfWords(tokens: string[], vocabulary: string[]): number[] {
  const vec = new Array(vocabulary.length).fill(0)
  const seen = new Set<string>()
  tokens.forEach((t) => {
    const idx = vocabulary.indexOf(t)
    if (idx >= 0 && !seen.has(t)) {
      vec[idx] = 1
      seen.add(t)
    }
  })
  return vec
}

function relu(x: number): number {
  return x > 0 ? x : 0
}

function softmax(arr: number[]): number[] {
  const max = Math.max(...arr)
  const exp = arr.map((x) => Math.exp(x - max))
  const sum = exp.reduce((a, b) => a + b, 0)
  return exp.map((x) => x / sum)
}

export class LaborCodeNeuralNet {
  private vocabulary: string[]
  private W1: number[][]
  private W2: number[][]
  private b1: number[]
  private b2: number[]

  constructor() {
    this.vocabulary = buildVocabulary(articulosCodigoTrabajo)
    const V = this.vocabulary.length
    const N = articulosCodigoTrabajo.length

    this.W1 = Array.from({ length: V }, () =>
      Array.from({ length: HIDDEN_SIZE }, () => (Math.random() - 0.5) * 0.1)
    )
    this.b1 = Array.from({ length: HIDDEN_SIZE }, () => 0)
    this.W2 = Array.from({ length: HIDDEN_SIZE }, () =>
      Array.from({ length: N }, () => (Math.random() - 0.5) * 0.1)
    )
    this.b2 = Array.from({ length: N }, () => 0)

    this.train()
  }

  private train(): void {
    const N = articulosCodigoTrabajo.length
    const V = this.vocabulary.length

    for (let epoch = 0; epoch < EPOCHS; epoch++) {
      articulosCodigoTrabajo.forEach((art, articleIdx) => {
        art.keywords.forEach((kw) => {
          const token = kw.toLowerCase()
          const j = this.vocabulary.indexOf(token)
          if (j < 0) return
          const input = new Array(V).fill(0)
          input[j] = 1

          const hidden = this.b1.map((b, i) =>
            relu(input.reduce((s, x, k) => s + x * this.W1[k][i], 0) + b)
          )
          const out = this.b2.map((b, i) =>
            hidden.reduce((s, h, k) => s + h * this.W2[k][i], 0) + b
          )
          const probs = softmax(out)
          const target = articleIdx

          const dOut = out.map((_, i) => (i === target ? 1 : 0) - probs[i])
          const dHidden = new Array(HIDDEN_SIZE).fill(0)
          for (let k = 0; k < HIDDEN_SIZE; k++) {
            for (let i = 0; i < N; i++) dHidden[k] += dOut[i] * this.W2[k][i]
            dHidden[k] *= hidden[k] > 0 ? 1 : 0
          }

          for (let i = 0; i < N; i++) {
            this.b2[i] += LEARNING_RATE * dOut[i]
            for (let k = 0; k < HIDDEN_SIZE; k++)
              this.W2[k][i] += LEARNING_RATE * dOut[i] * hidden[k]
          }
          for (let k = 0; k < HIDDEN_SIZE; k++) {
            this.b1[k] += LEARNING_RATE * dHidden[k]
            for (let jj = 0; jj < V; jj++)
              this.W1[jj][k] += LEARNING_RATE * dHidden[k] * input[jj]
          }
        })
      })
    }
  }

  predict(userMessage: string): { articleIndex: number; confidence: number } {
    const tokens = tokenize(userMessage)
    if (tokens.length === 0)
      return { articleIndex: 0, confidence: 0 }

    const input = bagOfWords(tokens, this.vocabulary)
    const inputNorm = input.reduce((a, b) => a + b, 0) || 1
    const x = input.map((v) => v / inputNorm)

    const hidden = this.b1.map((b, i) =>
      relu(x.reduce((s, val, k) => s + val * this.W1[k][i], 0) + b)
    )
    const out = this.b2.map((b, i) =>
      hidden.reduce((s, h, k) => s + h * this.W2[k][i], 0) + b
    )
    const probs = softmax(out)
    let bestIdx = 0
    let bestVal = probs[0]
    probs.forEach((p, i) => {
      if (p > bestVal) {
        bestVal = p
        bestIdx = i
      }
    })
    return { articleIndex: bestIdx, confidence: bestVal }
  }
}

let modelInstance: LaborCodeNeuralNet | null = null

export function getLaborCodeModel(): LaborCodeNeuralNet {
  if (!modelInstance) modelInstance = new LaborCodeNeuralNet()
  return modelInstance
}

export function getArticleByIndex(index: number) {
  return articulosCodigoTrabajo[index] ?? articulosCodigoTrabajo[0]
}

export { articulosCodigoTrabajo }
