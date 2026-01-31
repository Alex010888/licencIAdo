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
import {
  getLaborCodeModelAsync,
  getLaborCodeModel,
  getArticleByIndex,
} from '@/assistant/laborCodeModel'
import { obtenerRespuestaConversacional } from '@/assistant/conversacion'

interface Message {
  id: string
  role: 'user' | 'assistant'
  text: string
  articleRef?: { articulo: string; titulo: string }
}

const WELCOME =
  '¡Hola! Qué gusto que estés aquí. Soy tu asesor en temas del Código de Trabajo de El Salvador. Puedes preguntarme con confianza sobre tus derechos: contrato, salario, despido, indemnización, vacaciones, aguinaldo u horarios. Escribe como si hablaras con un amigo; aquí no hay preguntas tontas. ¿En qué te ayudo hoy?'

interface AssistantChatProps {
  embedded?: boolean
  open?: boolean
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
    { id: '0', role: 'assistant', text: WELCOME },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [modelReady, setModelReady] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const modelRef = useRef<{
    predict: (msg: string) => { articleIndex: number; confidence: number }
 } | null>(null)

  useEffect(() => {
    getLaborCodeModelAsync()
      .then((m) => {
        modelRef.current = m
        setModelReady(true)
      })
      .catch(() => {
        modelRef.current = getLaborCodeModel()
        setModelReady(true)
      })
  }, [])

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
      const conversacion = obtenerRespuestaConversacional(text)
      if (conversacion) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            text: conversacion.texto,
          },
        ])
        setLoading(false)
        return
      }

      const model = modelRef.current ?? getLaborCodeModel()
      const { articleIndex, confidence } = model.predict(text)
      const article = getArticleByIndex(articleIndex)

      const reply =
        confidence > 0.12
          ? article.contenido
          : 'No encontré algo exacto para tu consulta, pero no te preocupes: como trabajador o trabajadora (público o privado) puedes acudir al Ministerio de Trabajo o a un abogado laboral para asesoría personalizada. Si quieres, intenta preguntar con otras palabras (por ejemplo: despido, salario, vacaciones, contrato, aguinaldo) y vemos si te puedo orientar mejor.'

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: reply,
          articleRef:
            confidence > 0.12
              ? { articulo: article.articulo, titulo: article.titulo }
              : undefined,
        },
      ])
      setLoading(false)
    }, 300)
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
            Asesor laboral · Aquí para ayudarte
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
            Déjame revisar eso...
          </Typography>
        )}
        <div ref={messagesEndRef} />
      </Box>
      <Box sx={{ p: 1.5, borderTop: 1, borderColor: 'divider' }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Escribe tu duda aquí, por ejemplo: ¿me corresponden vacaciones?"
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
        {!modelReady && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
            Cargando modelo...
          </Typography>
        )}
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
          aria-label="Consultar Código de Trabajo (asesor IA)"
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
