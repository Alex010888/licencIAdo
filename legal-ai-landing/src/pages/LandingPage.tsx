import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Grid,
  AppBar,
  Toolbar,
} from '@mui/material'
import ArticleIcon from '@mui/icons-material/Article'
import ViewModuleIcon from '@mui/icons-material/ViewModule'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import GavelIcon from '@mui/icons-material/Gavel'
import { AssistantChat } from '@/components/AssistantChat'

export function LandingPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AssistantChat />
      <AppBar position="static" color="primary" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="span" sx={{ flexGrow: 1 }}>
            LicenciadoSV
          </Typography>
          <Button color="inherit" startIcon={<ArticleIcon />}>
            Contenido
          </Button>
          <Button color="inherit" startIcon={<ViewModuleIcon />}>
            Planes
          </Button>
          <Button color="inherit" startIcon={<HelpOutlineIcon />}>
            Guía de uso
          </Button>
          <Button color="inherit" sx={{ ml: 1 }}>
            Iniciar sesión
          </Button>
          <Button variant="outlined" color="inherit" sx={{ ml: 1 }}>
            Prueba gratis
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        {/* Hero */}
        <Box
          component="section"
          sx={{
            py: { xs: 6, md: 10 },
            textAlign: 'center',
          }}
        >
          <Typography
            component="h1"
            variant="h3"
            fontWeight="bold"
            gutterBottom
            sx={{ typography: { xs: 'h4', md: 'h3' } }}
          >
            Tu abogado inteligente en la nube
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 640, mx: 'auto', mb: 4 }}
          >
            Análisis de contratos, trámites legales paso a paso y consultas en
            lenguaje natural. Asistente ya entrenado con las leyes del trabajador
            de cada país.
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Button variant="contained" size="large">
              Empezar ahora
            </Button>
            <Button variant="outlined" size="large">
              Ver demo
            </Button>
          </Stack>
        </Box>

        {/* Features */}
        <Box component="section" sx={{ py: 8 }}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            fontWeight="bold"
          >
            Todo lo que necesitas para tus temas legales
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            align="center"
            sx={{ mb: 6, maxWidth: 560, mx: 'auto' }}
          >
            Una plataforma SaaS diseñada para particulares y pequeñas empresas.
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <GavelIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" gutterBottom>
                  Leyes del trabajador por país
                </Typography>
                <Typography color="text.secondary">
                  Asistente ya entrenado con la normativa laboral de cada país:
                  derechos, obligaciones y consultas específicas por jurisdicción.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Análisis de contratos
                </Typography>
                <Typography color="text.secondary">
                  Sube tus contratos y obtén un análisis claro de cláusulas,
                  riesgos y recomendaciones en minutos.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Trámites paso a paso
                </Typography>
                <Typography color="text.secondary">
                  Guías detalladas para trámites legales: requisitos, plazos y
                  documentación necesaria.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: 1,
                  borderColor: 'divider',
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Chatbot en lenguaje natural
                </Typography>
                <Typography color="text.secondary">
                  Haz tus consultas legales en lenguaje natural y recibe
                  respuestas claras y orientativas.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* CTA */}
        <Box
          component="section"
          sx={{
            py: 8,
            textAlign: 'center',
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 6,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
            }}
          >
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Prueba el LicenciadoSV sin compromiso
            </Typography>
            <Typography sx={{ mb: 3, opacity: 0.9 }}>
              Plan gratuito disponible. Sin tarjeta de crédito.
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
              }}
            >
              Crear cuenta gratis
            </Button>
          </Paper>
        </Box>

        <Box
          component="footer"
          sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} LicenciadoSV. Todos los derechos
            reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

