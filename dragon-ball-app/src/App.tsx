import { useState, useEffect } from 'react';
import { 
  Grid, Container, Typography, CircularProgress, Box, 
  TextField, ThemeProvider, createTheme, CssBaseline, Paper 
} from '@mui/material';

import { type Character } from './components/types';
import CharacterCard from './components/CharacterCard';
import CharacterDetailModal from './components/CharacterDetailModal';

// 1. CREAMOS EL TEMA VISUAL (Colores de Dragon Ball y Modo Oscuro)
const dbzTheme = createTheme({
  palette: {
    mode: 'dark', // Fondo oscuro elegante
    primary: {
      main: '#FF6C00', // Naranja Dragon Ball
    },
    secondary: {
      main: '#0047AB', // Azul de los trajes
    },
    background: {
      default: '#121212', // Color del fondo de la página
      paper: '#1E1E1E',   // Color del fondo de las tarjetas y modales
    },
  },
});

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  
  // 2. NUEVO ESTADO: Guarda lo que el usuario escribe en el buscador
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        // Aumentamos a 50 personajes para tener más variedad al buscar
        const response = await fetch('https://dragonball-api.com/api/characters?limit=50');
        const data = await response.json();
        setCharacters(data.items); 
        setIsLoading(false);
      } catch (error) {
        console.error("Error al cargar la API", error);
        setIsLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  // 3. LÓGICA DE FILTRADO: Filtra la lista según lo escrito (ignorando mayúsculas)
  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      // Aplicamos el tema oscuro a la pantalla de carga también
      <ThemeProvider theme={dbzTheme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <CircularProgress size={80} color="primary" />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    // Envolvemos toda la app en el Tema que creamos arriba
    <ThemeProvider theme={dbzTheme}>
      <CssBaseline /> {/* Esto resetea los márgenes y pinta el fondo oscuro */}
      
      <Container sx={{ py: 4, minHeight: '100vh' }}>
        
        {/* ENCABEZADO Y BUSCADOR (Dentro de una caja resaltada) */}
        <Paper elevation={4} sx={{ p: 4, mb: 5, textAlign: 'center', borderRadius: 3 }}>
          <Typography variant="h3" gutterBottom color="primary" sx={{ fontWeight: '900', textTransform: 'uppercase' }}>
            Enciclopedia Z
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
            Busca el nombre de un guerrero para revelar su información clasificada
          </Typography>
          
          <TextField 
            fullWidth
            variant="outlined"
            placeholder="Ejemplo: Goku, Vegeta, Freezer..."
            value={searchTerm}
            // Cada vez que se teclea, se actualiza el estado de búsqueda
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ maxWidth: 500 }}
            color="primary"
          />
        </Paper>

        {/* 4. RENDERIZADO CONDICIONAL: ¿Mostrar personajes o mensaje de espera? */}
        {searchTerm.trim() === '' ? (
          
          // CASO A: El buscador está vacío
          <Box sx={{ textAlign: 'center', mt: 8, opacity: 0.6 }}>
            <Typography variant="h5" sx={{ mb: 1 }}>El radar del dragón está inactivo...</Typography>
            <Typography variant="body1">Ingresa un nombre en el buscador de arriba para localizar personajes.</Typography>
          </Box>
          
        ) : (
          
          // CASO B: El usuario escribió algo
          <Grid container spacing={3}>
            {filteredCharacters.length > 0 ? (
              // Si hay coincidencias, dibujamos las tarjetas
              filteredCharacters.map((char) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={char.id}>
                  <CharacterCard 
                    character={char} 
                    onSelect={(personaje) => setSelectedCharacter(personaje)} 
                  />
                </Grid>
              ))
            ) : (
              // Si escribió un nombre que no existe en la API
              <Box sx={{ width: '100%', textAlign: 'center', mt: 6 }}>
                <Typography variant="h6" color="error">
                  No se detectó ningún nivel de Ki con ese nombre. Intenta con otro.
                </Typography>
              </Box>
            )}
          </Grid>
          
        )}

        {/* El Modal Secundario sigue funcionando igual */}
        <CharacterDetailModal 
          character={selectedCharacter} 
          open={selectedCharacter !== null}
          onClose={() => setSelectedCharacter(null)}
        />
      </Container>
    </ThemeProvider>
  );
}