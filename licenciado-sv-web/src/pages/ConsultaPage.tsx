import { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import DeleteIcon from '@mui/icons-material/Delete'
import type { TipoUsuario, TipoContratoAmbito, TipoContratoSector, TipoProyecto } from '@/types/consulta'

const TIPOS_USUARIO: { value: TipoUsuario; label: string }[] = [
  { value: 'empleado', label: 'Empleado' },
  { value: 'empleador', label: 'Empleador' },
  { value: 'consulta_general', label: 'Consulta General' },
]

const TIPOS_CONTRATO_AMBITO: { value: TipoContratoAmbito; label: string }[] = [
  { value: 'individual', label: 'Individual' },
  { value: 'colectivo', label: 'Colectivo' },
]

const TIPOS_CONTRATO_SECTOR: { value: TipoContratoSector; label: string }[] = [
  { value: 'publico', label: 'Público' },
  { value: 'privado', label: 'Privado' },
]

const TIPOS_PROYECTO: { value: TipoProyecto; label: string }[] = [
  { value: 'indefinido', label: 'Indefinido' },
  { value: 'tiempo_determinado', label: 'Tiempo Determinado' },
]

const ACCEPTED_TYPES = '.pdf,.doc,.docx,image/*'

export function ConsultaPage() {
  const navigate = useNavigate()
  const [tipoUsuario, setTipoUsuario] = useState<TipoUsuario>('consulta_general')
  const [tipoContratoAmbito, setTipoContratoAmbito] = useState<TipoContratoAmbito>('individual')
  const [tipoContratoSector, setTipoContratoSector] = useState<TipoContratoSector>('privado')
  const [tipoProyecto, setTipoProyecto] = useState<TipoProyecto>('indefinido')
  const [archivos, setArchivos] = useState<File[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files?.length) return
    setArchivos((prev) => [...prev, ...Array.from(files)])
  }

  const removeFile = (index: number) => {
    setArchivos((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      tipoUsuario,
      tipoContratoAmbito,
      tipoContratoSector,
      tipoProyecto,
      archivos: archivos.map((f) => ({ name: f.name, size: f.size })),
    }
    sessionStorage.setItem('licenciado-sv-consulta', JSON.stringify(data))
    navigate('/resultados')
  }

  return (
    <Box sx={{ py: 6, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.main" align="center">
          Formulario de Consulta
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
          Sube tu documento y selecciona el tipo de usuario y contrato para obtener un análisis simulado.
        </Typography>

        <Paper elevation={0} sx={{ p: 4, border: 1, borderColor: 'divider' }}>
          <form onSubmit={handleSubmit}>
            <Stack spacing={4}>
              <FormControl fullWidth required>
                <InputLabel>Tipo de usuario</InputLabel>
                <Select
                  value={tipoUsuario}
                  label="Tipo de usuario"
                  onChange={(e) => setTipoUsuario(e.target.value as TipoUsuario)}
                >
                  {TIPOS_USUARIO.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>Ámbito del contrato</InputLabel>
                <Select
                  value={tipoContratoAmbito}
                  label="Ámbito del contrato"
                  onChange={(e) => setTipoContratoAmbito(e.target.value as TipoContratoAmbito)}
                >
                  {TIPOS_CONTRATO_AMBITO.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel>Sector del contrato</InputLabel>
                <Select
                  value={tipoContratoSector}
                  label="Sector del contrato"
                  onChange={(e) => setTipoContratoSector(e.target.value as TipoContratoSector)}
                >
                  {TIPOS_CONTRATO_SECTOR.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>Tipo de proyecto</InputLabel>
                <Select
                  value={tipoProyecto}
                  label="Tipo de proyecto"
                  onChange={(e) => setTipoProyecto(e.target.value as TipoProyecto)}
                >
                  {TIPOS_PROYECTO.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box>
                <Typography variant="subtitle2" gutterBottom color="text.secondary">
                  Carga de archivos (PDF, Word, imágenes)
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUploadIcon />}
                  sx={{ mb: 2 }}
                >
                  Seleccionar archivos
                  <input
                    type="file"
                    hidden
                    accept={ACCEPTED_TYPES}
                    multiple
                    onChange={handleFileChange}
                  />
                </Button>
                <FormHelperText>Formatos: PDF, DOC, DOCX, imágenes</FormHelperText>
                {archivos.length > 0 && (
                  <List dense sx={{ border: 1, borderColor: 'divider', borderRadius: 1, mt: 1 }}>
                    {archivos.map((file, i) => (
                      <ListItem key={i}>
                        <ListItemText primary={file.name} secondary={`${(file.size / 1024).toFixed(1)} KB`} />
                        <ListItemSecondaryAction>
                          <IconButton edge="end" size="small" onClick={() => removeFile(i)} aria-label="Eliminar">
                            <DeleteIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                )}
              </Box>

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
              >
                Analizar contrato (resultado simulado)
              </Button>
            </Stack>
          </form>
        </Paper>
      </Container>
    </Box>
  )
}
