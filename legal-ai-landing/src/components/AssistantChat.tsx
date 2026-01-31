import { useState, useRef, useEffect } from 'react'
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Fab,
  Collapse,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import CloseIcon from '@mui/icons-material/Close'
import { getLaborCodeModel, getArticleByIndex } from '@/assistant/laborCodeModel'

interface Message {
  id: string
  role: 'user' | 'assistant'
  text: string
  articleRef?: { articulo: string; titulo: string }
}

const WELCOME =
  'Hola. Soy tu asesor en leyes del trabajador de El Salvador. Estoy aquí para orientarte si eres trabajador del sector público o privado y no conoces bien tus derechos. Puedes preguntarme en lenguaje sencillo: contrato, salario, despido, indemnización, vacaciones, aguinaldo, horarios, licencias, qué te debe tu empleador o qué puedes hacer si te despiden. ¿Sobre qué tema necesitas orientación?'

interface AssistantChatProps {
  /** Si es true, el chat se muestra embebido en la página (sin Fab ni overlay). */
  embedded?: boolean
  /** Control externo: si se pasa, el estado open viene del padre. */
  open?: boolean
  /** Callback cuando debe abrirse o cerrarse el chat (modo controlado). */
  onOpenChange?: (open: boolean) => void
}

export function AssistantChat({
  embedded = false,
  open: openProp,
  onOpenChange,
}: AssistantChatProps) {
  const [openInternal, setOpenInternal] = useState(embedded)
  const isControlled = openProp !== undefined && onOpenChange !== undefined
  const open = isControlled ? openProp : openInternal
  const setOpen = isControlled ? onOpenChange : setOpenInternal
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      text: WELCOME,
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const modelRef = useRef(getLaborCodeModel())

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    const text = input.trim()
    if (!text || loading) return

    setInput('')
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: 'user', text },
    ])
    setLoading(true)

    setTimeout(() => {
      const model = modelRef.current
      const { articleIndex, confidence } = model.predict(text)
      const article = getArticleByIndex(articleIndex)

      const reply =
        confidence > 0.15
          ? article.contenido
          : 'No encontré una disposición específica para tu consulta. Como trabajador (público o privado) puedes acudir al Ministerio de Trabajo o a un abogado laboral para asesoría personalizada. Si quieres, intenta preguntar con otras palabras (por ejemplo: despido, salario, vacaciones, contrato).'

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: reply,
          articleRef:
            confidence > 0.15
              ? { articulo: article.articulo, titulo: article.titulo }
              : undefined,
        },
      ])
      setLoading(false)
    }, 400)
  }

  const chatContent = (
    <Paper
      elevation={embedded ? 0 : 8}
      sx={{
        ...(embedded
          ? {
              width: '100%',
              height: 480,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              border: 1,
              borderColor: 'divider',
            }
          : {
              position: 'fixed',
              bottom: 24,
              right: 24,
              width: 380,
              height: 520,
              display: 'flex',
              flexDirection: 'column',
              zIndex: 1300,
              overflow: 'hidden',
            }),
      }}
    >
      <Box
        sx={{
          p: 1.5,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SmartToyIcon />
          <Typography variant="subtitle1" fontWeight="bold">
            Asesor en leyes del trabajador · Público y privado
          </Typography>
        </Box>
        {!embedded && (
          <IconButton
            size="small"
            color="inherit"
            onClick={() => setOpen(false)}
            aria-label="Cerrar"
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
            }}
          >
            {messages.map((msg) => (
              <Box
                key={msg.id}
                sx={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '90%',
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 1.5,
                    bgcolor: msg.role === 'user' ? 'primary.light' : 'grey.100',
                    color: msg.role === 'user' ? 'primary.contrastText' : 'text.primary',
                  }}
                >
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {msg.text}
                  </Typography>
                  {msg.articleRef && (
                    <Typography
                      variant="caption"
                      sx={{ display: 'block', mt: 0.5, opacity: 0.9 }}
                    >
                      {msg.articleRef.articulo}: {msg.articleRef.titulo}
                    </Typography>
                  )}
                </Paper>
              </Box>
            ))}
            {loading && (
              <Typography variant="caption" color="text.secondary">
                Buscando en el Código de Trabajo...
              </Typography>
            )}
            <div ref={messagesEndRef} />
          </Box>
          <Box sx={{ p: 1.5, borderTop: 1, borderColor: 'divider' }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Ej: ¿Qué me corresponde si me despiden? ¿Cuántas horas puedo trabajar?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              disabled={loading}
              InputProps={{
                endAdornment: (
                  <IconButton
                    color="primary"
                    onClick={handleSend}
                    disabled={!input.trim() || loading}
                    aria-label="Enviar"
                  >
                    <SendIcon />
                  </IconButton>
                ),
              }}
            />
          </Box>
    </Paper>
  )

  if (embedded) {
    return chatContent
  }

  return (
    <>
      {open && (
        <Box
          aria-hidden
          onClick={() => setOpen(false)}
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1299,
            bgcolor: 'transparent',
            cursor: 'default',
          }}
        />
      )}
      <Collapse in={open}>{chatContent}</Collapse>
      {!open && (
        <Fab
          color="primary"
          aria-label="Asesor en leyes del trabajador (público y privado)"
          onClick={() => setOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1299,
          }}
        >
          <SmartToyIcon />
        </Fab>
      )}
    </>
  )
}
