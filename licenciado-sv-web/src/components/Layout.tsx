import { ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useMediaQuery,
  useTheme,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { useState } from 'react'
import { AssistantChat } from './AssistantChat'

const NAV_ITEMS = [
  { label: 'Inicio', path: '/' },
  { label: 'Servicios', path: '/#servicios' },
  { label: 'Consulta', path: '/consulta' },
  { label: 'Contacto', path: '/#contacto' },
]

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleNav = (path: string) => {
    setDrawerOpen(false)
    if (path.startsWith('/#')) {
      const id = path.slice(2)
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate('/')
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 350)
      }
    } else {
      navigate(path)
    }
  }

  const navButtons = (
    <>
      {NAV_ITEMS.map((item) => (
        <Button
          key={item.path}
          color="inherit"
          onClick={() => handleNav(item.path)}
          sx={{
            ...(location.pathname === item.path || (item.path === '/' && location.pathname === '/')
              ? { borderBottom: 2, borderColor: 'white', borderRadius: 0 }
              : {}),
          }}
        >
          {item.label}
        </Button>
      ))}
    </>
  )

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'primary.main',
          background: 'linear-gradient(90deg, #05121c 0%, #0a1929 40%, #0d2137 70%, #1a3a5c 100%)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            component="button"
            onClick={() => navigate('/')}
            sx={{
              color: 'white',
              cursor: 'pointer',
              border: 'none',
              background: 'none',
              fontWeight: 700,
            }}
          >
            LicencIAdo SV
          </Typography>
          {isMobile ? (
            <>
              <IconButton color="inherit" onClick={() => setDrawerOpen(true)} aria-label="Menú">
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{ sx: { bgcolor: 'primary.dark', width: 260 } }}
              >
                <List sx={{ pt: 2 }}>
                  {NAV_ITEMS.map((item) => (
                    <ListItem key={item.path} disablePadding>
                      <ListItemButton onClick={() => handleNav(item.path)}>
                        <ListItemText primary={item.label} primaryTypographyProps={{ color: 'white' }} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Drawer>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 0.5 }}>{navButtons}</Box>
          )}
        </Toolbar>
      </AppBar>
      <main>{children}</main>
      <AssistantChat />
    </Box>
  )
}
