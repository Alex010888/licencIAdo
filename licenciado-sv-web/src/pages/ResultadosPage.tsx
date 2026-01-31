import { useEffect, useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  LinearProgress,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Button,
  Divider,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import WarningIcon from '@mui/icons-material/Warning'
import GavelIcon from '@mui/icons-material/Gavel'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { getSimulatedResult } from '@/data/simulatedResults'

function CircularProgress({ value, size = 140 }: { value: number; size?: number }) {
  const stroke = 10
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const offset = circumference - (value / 100) * circumference
  const color = value >= 80 ? '#2e7d32' : value >= 60 ? '#ed6c02' : '#d32f2f'
  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="primary.main">
          {value}%
        </Typography>
      </Box>
    </Box>
  )
}

interface StoredConsulta {
  tipoUsuario: string
  tipoContratoAmbito: string
  tipoContratoSector: string
  tipoProyecto: string
  archivos: { name: string; size: number }[]
}

export function ResultadosPage() {
  const navigate = useNavigate()
  const [data, setData] = useState<StoredConsulta | null>(null)
  const [resultado, setResultado] = useState<ReturnType<typeof getSimulatedResult> | null>(null)

  useEffect(() => {
    const raw = sessionStorage.getItem('licenciado-sv-consulta')
    if (!raw) {
      navigate('/consulta')
      return
    }
    try {
      const parsed: StoredConsulta = JSON.parse(raw)
      setData(parsed)
      setResultado(
        getSimulatedResult(
          parsed.tipoContratoAmbito,
          parsed.tipoContratoSector,
          parsed.tipoProyecto
        )
      )
    } catch {
      navigate('/consulta')
    }
  }, [navigate])

  if (!resultado || !data) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography>Cargando resultados...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ py: 6, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/consulta')}
          sx={{ mb: 3, color: 'primary.main' }}
        >
          Volver a Consulta
        </Button>

        <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.main">
          Dashboard de Análisis (resultado simulado)
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Prototipo: los resultados mostrados son de ejemplo para ilustrar el servicio.
        </Typography>

        <Grid container spacing={4}>
          {/* Resumen y tipo de contrato */}
          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: 'divider', height: '100%' }}>
              <Typography variant="h6" gutterBottom color="primary.main">
                Tipo de contrato analizado
              </Typography>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="caption" color="text.secondary">Contrato</Typography>
                  <Typography variant="body1" fontWeight="medium">{resultado.tipoContrato}</Typography>
                </Box>
                <Box sx={{ py: 1, px: 1.5, bgcolor: 'primary.main', color: 'white', borderRadius: 1 }}>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>Tipo de proyecto</Typography>
                  <Typography variant="body1" fontWeight="bold">{resultado.tipoProyecto}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Tipo de usuario</Typography>
                  <Typography variant="body1" fontWeight="medium">
                    {data.tipoUsuario === 'empleado' ? 'Empleado' : data.tipoUsuario === 'empleador' ? 'Empleador' : 'Consulta General'}
                  </Typography>
                </Box>
                {data.archivos?.length > 0 && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">Archivos cargados</Typography>
                    <Typography variant="body2">{data.archivos.length} archivo(s)</Typography>
                  </Box>
                )}
              </Stack>
            </Paper>
          </Grid>

          {/* Cumplimiento global con gráfico circular */}
          <Grid item xs={12} md={8}>
            <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: 'divider', height: '100%' }}>
              <Typography variant="h6" gutterBottom color="primary.main">
                Cumplimiento normativo global
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4, mb: 2 }}>
                <CircularProgress value={resultado.cumplimientoGlobal} size={140} />
                <Box sx={{ flex: 1, minWidth: 200 }}>
                  <LinearProgress
                    variant="determinate"
                    value={resultado.cumplimientoGlobal}
                    sx={{
                      height: 14,
                      borderRadius: 2,
                      bgcolor: 'grey.200',
                      mb: 1,
                      '& .MuiLinearProgress-bar': {
                        bgcolor: resultado.cumplimientoGlobal >= 80 ? 'success.main' : resultado.cumplimientoGlobal >= 60 ? 'warning.main' : 'error.main',
                        borderRadius: 2,
                      },
                    }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Requisitos legales (Código de Trabajo arts. 17-23, 268, 275, 277 y normativa relacionada).
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          {/* Cumplimiento por artículo */}
          <Grid item xs={12}>
            <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: 'divider' }}>
              <Typography variant="h6" gutterBottom color="primary.main">
                Cumplimiento por disposición (Art. 17-23, 268, 275, 277 Código de Trabajo)
              </Typography>
              <Stack spacing={2} sx={{ mt: 2 }}>
                {resultado.cumplimiento.map((item, i) => (
                  <Box key={i}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="body2" fontWeight="medium">{item.articulo}</Typography>
                      <Chip
                        size="small"
                        label={item.estado}
                        color={item.estado === 'Cumple' ? 'success' : 'warning'}
                        icon={item.estado === 'Cumple' ? <CheckCircleIcon /> : <WarningIcon />}
                      />
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={item.porcentaje}
                      sx={{
                        height: 8,
                        borderRadius: 1,
                        bgcolor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: item.porcentaje >= 80 ? 'success.main' : 'warning.main',
                        },
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">{item.porcentaje}%</Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>

          {/* Normativa aplicable */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: 'divider', height: '100%' }}>
              <Typography variant="h6" gutterBottom color="primary.main">
                Normativa legal aplicable
              </Typography>
              <List dense disablePadding>
                {resultado.normativa.map((n, i) => (
                  <ListItem key={i} disablePadding sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <GavelIcon fontSize="small" color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={n} primaryTypographyProps={{ variant: 'body2' }} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Análisis detallado: Beneficios, Obligaciones, Responsabilidades, Riesgos */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: 'divider', height: '100%' }}>
              <Typography variant="h6" gutterBottom color="primary.main">
                Análisis detallado
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle2" color="primary.main" gutterBottom>Beneficios</Typography>
                  <List dense disablePadding>
                    {resultado.beneficios.map((b, i) => (
                      <ListItem key={i} disablePadding sx={{ py: 0.25 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText primary={b} primaryTypographyProps={{ variant: 'body2' }} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="subtitle2" color="primary.main" gutterBottom>Obligaciones</Typography>
                  <List dense disablePadding>
                    {resultado.obligaciones.map((o, i) => (
                      <ListItem key={i} disablePadding sx={{ py: 0.25 }}>
                        <ListItemText primary={o} primaryTypographyProps={{ variant: 'body2' }} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="subtitle2" color="primary.main" gutterBottom>Responsabilidades</Typography>
                  <List dense disablePadding>
                    {resultado.responsabilidades.map((r, i) => (
                      <ListItem key={i} disablePadding sx={{ py: 0.25 }}>
                        <ListItemText primary={r} primaryTypographyProps={{ variant: 'body2' }} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="subtitle2" color="error.main" gutterBottom>Riesgos</Typography>
                  <List dense disablePadding>
                    {resultado.riesgos.map((r, i) => (
                      <ListItem key={i} disablePadding sx={{ py: 0.25 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <WarningIcon fontSize="small" color="warning" />
                        </ListItemIcon>
                        <ListItemText primary={r} primaryTypographyProps={{ variant: 'body2' }} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/consulta')}
            sx={{ borderColor: 'primary.main', color: 'primary.main' }}
          >
            Nueva consulta
          </Button>
        </Box>
      </Container>
    </Box>
  )
}
