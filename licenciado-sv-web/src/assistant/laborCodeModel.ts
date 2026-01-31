/**
 * Red neuronal entrenada con el Código de Trabajo de El Salvador.
 * TensorFlow.js con tensores float32 para respuestas coherentes.
 * Entrada: consulta del usuario (bag-of-words). Salida: artículo más relevante.
 */
import * as tf from '@tensorflow/tfjs'
import { articulosCodigoTrabajo } from '@/data/codigoTrabajoElSalvador'

const HIDDEN_SIZE = 64
const EPOCHS = 80
const BATCH_SIZE = 32
const LEARNING_RATE = 0.05
const CACHE_KEY = 'licenciado-sv-nn-weights'
const VOCAB_CACHE_KEY = 'licenciado-sv-nn-vocab'

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((s) => s.length > 1)
}

function buildVocabulary(): string[] {
  const cached = sessionStorage.getItem(VOCAB_CACHE_KEY)
  if (cached) {
    try {
      return JSON.parse(cached) as string[]
    } catch {
      /* ignore */
    }
  }
  const set = new Set<string>()
  articulosCodigoTrabajo.forEach((a) => {
    a.keywords.forEach((k) => set.add(k.toLowerCase()))
    a.preguntas.forEach((p) => tokenize(p).forEach((t) => set.add(t)))
  })
  const vocab = Array.from(set)
  if (vocab.length === 0) vocab.push('_unk_')
  try {
    sessionStorage.setItem(VOCAB_CACHE_KEY, JSON.stringify(vocab))
  } catch {
    /* ignore */
  }
  return vocab
}

function bagOfWordsFloat32(tokens: string[], vocabulary: string[]): number[] {
  const vec = new Array(vocabulary.length).fill(0)
  const seen = new Set<string>()
  tokens.forEach((t) => {
    const idx = vocabulary.indexOf(t)
    if (idx >= 0 && !seen.has(t)) {
      vec[idx] = 1
      seen.add(t)
    }
  })
  const sum = vec.reduce((a, b) => a + b, 0) || 1
  return vec.map((v) => v / sum)
}

/** Genera datos de entrenamiento: (input float32[], articleIndex). */
function buildTrainingData(
  vocabulary: string[]
): { xs: number[][]; ys: number[] } {
  const xs: number[][] = []
  const ys: number[] = []
  articulosCodigoTrabajo.forEach((art, articleIdx) => {
    art.keywords.forEach((kw) => {
      const tokens = tokenize(kw)
      if (tokens.length === 0) return
      xs.push(bagOfWordsFloat32(tokens, vocabulary))
      ys.push(articleIdx)
    })
    art.preguntas.forEach((preg) => {
      const tokens = tokenize(preg)
      if (tokens.length === 0) return
      xs.push(bagOfWordsFloat32(tokens, vocabulary))
      ys.push(articleIdx)
    })
  })
  return { xs, ys }
}

let modelInstance: tf.LayersModel | null = null
let vocabulary: string[] | null = null
let numClasses: number | null = null

function getVocabulary(): string[] {
  if (!vocabulary) vocabulary = buildVocabulary()
  return vocabulary
}

function getNumClasses(): number {
  if (numClasses === null) numClasses = articulosCodigoTrabajo.length
  return numClasses
}

/** Crea y compila el modelo (tensores float32 por defecto en TF.js). */
function createModel(inputDim: number, numClasses: number): tf.LayersModel {
  const model = tf.sequential({
    layers: [
      tf.layers.dense({
        inputShape: [inputDim],
        units: HIDDEN_SIZE,
        activation: 'relu',
        kernelInitializer: 'glorotNormal',
        useBias: true,
      }),
      tf.layers.dropout({ rate: 0.2 }),
      tf.layers.dense({
        units: numClasses,
        activation: 'softmax',
        kernelInitializer: 'glorotNormal',
        useBias: true,
      }),
    ],
  })
  model.compile({
    optimizer: tf.train.adam(LEARNING_RATE),
    loss: 'categoricalCrossentropy',
    metrics: ['accuracy'],
  })
  return model
}

/** Entrena el modelo con los datos del Código de Trabajo. */
async function trainModel(
  model: tf.LayersModel,
  xs: number[][],
  ys: number[]
): Promise<void> {
  const numClasses = getNumClasses()
  const xTensor = tf.tensor2d(xs, [xs.length, xs[0].length], 'float32')
  const yOneHot = tf.oneHot(
    tf.tensor1d(ys, 'int32'),
    numClasses
  ) as tf.Tensor2D

  await model.fit(xTensor, yOneHot, {
    epochs: EPOCHS,
    batchSize: Math.min(BATCH_SIZE, xs.length),
    shuffle: true,
    verbose: 0,
  })

  xTensor.dispose()
  yOneHot.dispose()
}

/** Carga pesos desde caché si existen. */
async function loadWeightsFromCache(
  model: tf.LayersModel
): Promise<boolean> {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return false
    const weights = JSON.parse(raw) as Array<{
      name: string
      data: number[]
      shape: number[]
    }>
    if (!Array.isArray(weights) || weights.length === 0) return false
    const weightTensors = weights.map((w) =>
      tf.tensor(w.data, w.shape as [number, ...number[]], 'float32')
    )
    model.setWeights(weightTensors)
    weightTensors.forEach((t) => t.dispose())
    return true
  } catch {
    return false
  }
}

/** Guarda pesos en caché (serializa tensores a float32, con shape). */
async function saveWeightsToCache(model: tf.LayersModel): Promise<void> {
  try {
    const weights = await model.getWeights()
    const serialized = weights.map((t) => ({
      name: t.name,
      data: Array.from(t.dataSync()),
      shape: Array.from(t.shape),
    }))
    weights.forEach((t) => t.dispose())
    localStorage.setItem(CACHE_KEY, JSON.stringify(serialized))
  } catch {
    /* ignore */
  }
}

/** Inicializa o recupera el modelo (entrena si no hay caché). */
export async function getLaborCodeModelAsync(): Promise<{
  predict: (userMessage: string) => { articleIndex: number; confidence: number }
}> {
  const vocab = getVocabulary()
  const numClassesVal = getNumClasses()
  const inputDim = vocab.length

  if (modelInstance) {
    return {
      predict(userMessage: string) {
        return predictWithModel(modelInstance!, vocab, numClassesVal, userMessage)
      },
    }
  }

  const model = createModel(inputDim, numClassesVal)
  const loaded = await loadWeightsFromCache(model)

  if (!loaded) {
    const { xs, ys } = buildTrainingData(vocab)
    if (xs.length > 0 && xs[0].length === inputDim) {
      await trainModel(model, xs, ys)
      await saveWeightsToCache(model)
    }
  }

  modelInstance = model

  return {
    predict(userMessage: string) {
      return predictWithModel(modelInstance!, vocab, numClassesVal, userMessage)
    },
  }
}

function predictWithModel(
  model: tf.LayersModel,
  vocab: string[],
  numClassesVal: number,
  userMessage: string
): { articleIndex: number; confidence: number } {
  const tokens = tokenize(userMessage)
  if (tokens.length === 0) {
    return { articleIndex: 0, confidence: 0 }
  }

  const inputVec = bagOfWordsFloat32(tokens, vocab)
  const inputTensor = tf.tensor2d(
    [inputVec],
    [1, inputVec.length],
    'float32'
  )

  const output = model.predict(inputTensor) as tf.Tensor
  const probs = Array.from(output.dataSync()) as number[]
  inputTensor.dispose()
  output.dispose()

  let bestIdx = 0
  let bestVal = probs[0]
  probs.forEach((p, i) => {
    if (p > bestVal) {
      bestVal = p
      bestIdx = i
    }
  })

  return {
    articleIndex: Math.min(bestIdx, articulosCodigoTrabajo.length - 1),
    confidence: bestVal,
  }
}

/** Versión síncrona que usa un modelo ya cargado o uno simple de respaldo. */
let syncModel: { predict: (userMessage: string) => { articleIndex: number; confidence: number } } | null = null

export function getLaborCodeModel(): {
  predict: (userMessage: string) => { articleIndex: number; confidence: number }
} {
  if (syncModel) return syncModel
  getLaborCodeModelAsync().then((m) => {
    syncModel = m
  })
  return getFallbackModel()
}

function getFallbackModel(): {
  predict: (userMessage: string) => { articleIndex: number; confidence: number }
} {
  const vocab = getVocabulary()
  const numClassesVal = getNumClasses()
  const { xs, ys } = buildTrainingData(vocab)
  const simpleWeights = trainSimpleFallback(xs, ys, vocab.length, numClassesVal)
  return {
    predict(userMessage: string) {
      const tokens = tokenize(userMessage)
      if (tokens.length === 0) return { articleIndex: 0, confidence: 0 }
      const inputVec = bagOfWordsFloat32(tokens, vocab)
      const probs = simpleSoftmax(simpleWeights.forward(inputVec))
      let bestIdx = 0
      let bestVal = probs[0]
      probs.forEach((p, i) => {
        if (p > bestVal) {
          bestVal = p
          bestIdx = i
        }
      })
      return {
        articleIndex: Math.min(bestIdx, articulosCodigoTrabajo.length - 1),
        confidence: bestVal,
      }
    },
  }
}

function simpleSoftmax(arr: number[]): number[] {
  const max = Math.max(...arr)
  const exp = arr.map((x) => Math.exp(x - max))
  const sum = exp.reduce((a, b) => a + b, 0)
  return exp.map((x) => x / sum)
}

function trainSimpleFallback(
  xs: number[][],
  ys: number[],
  V: number,
  N: number
): {
  forward: (x: number[]) => number[]
} {
  const H = 32
  const lr = 0.1
  const epochs = 50
  const W1 = Array.from({ length: V }, () =>
    Array.from({ length: H }, () => (Math.random() - 0.5) * 0.1)
  )
  const b1 = Array.from({ length: H }, () => 0)
  const W2 = Array.from({ length: H }, () =>
    Array.from({ length: N }, () => (Math.random() - 0.5) * 0.1)
  )
  const b2 = Array.from({ length: N }, () => 0)

  for (let ep = 0; ep < epochs; ep++) {
    xs.forEach((input, idx) => {
      const target = ys[idx]
      const hidden = b1.map((b, i) =>
        Math.max(0, input.reduce((s, x, k) => s + x * W1[k][i], 0) + b)
      )
      const out = b2.map((b, i) =>
        hidden.reduce((s, h, k) => s + h * W2[k][i], 0) + b
      )
      const probs = simpleSoftmax(out)
      const dOut = out.map((_, i) => (i === target ? 1 : 0) - probs[i])
      const dHidden = new Array(H).fill(0)
      for (let k = 0; k < H; k++) {
        for (let i = 0; i < N; i++) dHidden[k] += dOut[i] * W2[k][i]
        dHidden[k] *= hidden[k] > 0 ? 1 : 0
      }
      for (let i = 0; i < N; i++) {
        b2[i] += lr * dOut[i]
        for (let k = 0; k < H; k++) W2[k][i] += lr * dOut[i] * hidden[k]
      }
      for (let k = 0; k < H; k++) {
        b1[k] += lr * dHidden[k]
        for (let j = 0; j < V; j++) W1[j][k] += lr * dHidden[k] * input[j]
      }
    })
  }

  return {
    forward(x: number[]) {
      const hidden = b1.map((b, i) =>
        Math.max(0, x.reduce((s, val, k) => s + val * W1[k][i], 0) + b)
      )
      return b2.map((b, i) =>
        hidden.reduce((s, h, k) => s + h * W2[k][i], 0) + b
      )
    },
  }
}

export function getArticleByIndex(index: number) {
  return articulosCodigoTrabajo[index] ?? articulosCodigoTrabajo[0]
}

export { articulosCodigoTrabajo }
