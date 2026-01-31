import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Grid,
  TextField,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import DescriptionIcon from '@mui/icons-material/Description'
import GavelIcon from '@mui/icons-material/Gavel'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import EmailIcon from '@mui/icons-material/Email'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <>
      {/* Hero / Inicio */}
      <Box
        sx={{
          background: 'linear-gradient(145deg, #05121c 0%, #0a1929 25%, #0d2137 50%, #1a3a5c 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ typography: { xs: 'h4', md: 'h3' } }}>
            LicencIAdo SV
          </Typography>
          <Typography variant="h5" sx={{ maxWidth: 640, mx: 'auto', mb: 4, opacity: 0.95 }}>
            Servicio de consulta de IA legal para El Salvador. Análisis de contratos y consultas legales con respaldo normativo.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/consulta')}
              sx={{
                bgcolor: 'secondary.main',
                color: 'white',
                '&:hover': { bgcolor: 'secondary.dark' },
              }}
            >
              Iniciar consulta
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
              sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'grey.300', bgcolor: 'rgba(255,255,255,0.08)' } }}
            >
              Ver servicios
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Servicios */}
      <Box id="servicios" component="section" sx={{ py: 8, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" fontWeight="bold" gutterBottom color="primary.main">
            Servicios
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 6, maxWidth: 560, mx: 'auto' }}>
            Análisis de contratos y consultas legales orientadas al Código de Trabajo y normativa aplicable en El Salvador.
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                  textAlign: 'center',
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: 2 },
                }}
              >
                <DescriptionIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6" gutterBottom color="primary.main">
                  Análisis de contratos
                </Typography>
                <Typography color="text.secondary">
                  Carga tu contrato (PDF, Word o imagen) y obtén un análisis de cumplimiento normativo y cláusulas relevantes.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                  textAlign: 'center',
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: 2 },
                }}
              >
                <GavelIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6" gutterBottom color="primary.main">
                  Cumplimiento normativo
                </Typography>
                <Typography color="text.secondary">
                  Revisión frente a art. 17-23, 268, 275, 277 del Código de Trabajo, Constitución y Ley de Servicio Civil.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                  textAlign: 'center',
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: 2 },
                }}
              >
                <SupportAgentIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6" gutterBottom color="primary.main">
                  Consulta legal
                </Typography>
                <Typography color="text.secondary">
                  Selecciona tipo de usuario y contrato (individual/colectivo, público/privado) para un análisis personalizado.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/consulta')}
              sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
            >
              Ir a Consulta
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Contacto */}
      <Box id="contacto" component="section" sx={{ py: 8, bgcolor: 'grey.50' }}>
        <Container maxWidth="md">
          <Typography variant="h4" align="center" fontWeight="bold" gutterBottom color="primary.main">
            Contacto
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
            Escríbenos para más información o soporte.
          </Typography>
          <Paper elevation={0} sx={{ p: 4, border: 1, borderColor: 'divider' }}>
            <Stack spacing={3}>
              <TextField fullWidth label="Nombre" variant="outlined" required />
              <TextField fullWidth label="Correo electrónico" type="email" variant="outlined" required />
              <TextField fullWidth label="Asunto" variant="outlined" />
              <TextField fullWidth label="Mensaje" multiline rows={4} variant="outlined" required />
              <Button
                variant="contained"
                size="large"
                startIcon={<EmailIcon />}
                sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
              >
                Enviar mensaje
              </Button>
            </Stack>
          </Paper>
          <Box sx={{ mt: 3, textAlign: 'center', color: 'text.secondary' }}>
            <Typography variant="body2">
              LicencIAdo SV · Servicio de consulta legal con IA para El Salvador
            </Typography>
          </Box>
        </Container>
      </Box>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: 'primary.dark', color: 'white' }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} LicencIAdo SV. Prototipo. Todos los derechos reservados.
        </Typography>
      </Box>
    </>
  )
}
