import { useState, useEffect } from 'react';
import { 
  Grid, Container, Typography, CircularProgress, Box, 
  TextField, ThemeProvider, createTheme, CssBaseline, Paper 
} from '@mui/material';

import { type Character } from './components/types';
import CharacterCard from './components/CharacterCard';
import CharacterDetailModal from './components/CharacterDetailModal';
// 👇 1. Importamos tu nuevo componente
import AlignmentFilter from './components/AlignmentFilter';

const dbzTheme = createTheme({
  palette: {
    mode: 'dark', 
    primary: {
      main: '#FF6C00', 
    },
    secondary: {
      main: '#0047AB', 
    },
    background: {
      default: '#121212', 
      paper: '#1E1E1E',   
    },
  },
});

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // 👇 2. NUEVO ESTADO: Guarda el botón seleccionado (Inicia en "Todos")
  const [filterType, setFilterType] = useState<string>('Todos');

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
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

  // 👇 3. LÓGICA DE FILTRADO AVANZADO (Buscador + Bando)
  const filteredCharacters = characters.filter((char) => {
    // Filtro 1: Que coincida con el texto
    const matchesSearch = char.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filtro 2: Que coincida con el bando usando la propiedad "affiliation" de la API
    let matchesAlignment = true; // Por defecto asumimos que pasa
    
    if (filterType === 'Buenos') {
      matchesAlignment = char.affiliation === 'Z Fighter' || char.affiliation === 'Earthling';
    } else if (filterType === 'Villanos') {
      matchesAlignment = char.affiliation === 'Villain' || char.affiliation === 'Army of Frieza' || char.affiliation === 'Red Ribbon Army';
    }

    // El personaje solo se muestra si pasa AMBOS filtros
    return matchesSearch && matchesAlignment;
  });

  if (isLoading) {
    return (
      <ThemeProvider theme={dbzTheme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <CircularProgress size={80} color="primary" />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={dbzTheme}>
      <CssBaseline /> 
      
      <Container sx={{ py: 4, minHeight: '100vh' }}>
        
        <Paper elevation={4} sx={{ p: 4, mb: 5, textAlign: 'center', borderRadius: 3 }}>
          <Typography variant="h3" gutterBottom color="primary" sx={{ fontWeight: '900', textTransform: 'uppercase' }}>
            Enciclopedia Z
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
            Busca un guerrero o fíltralos por su bando
          </Typography>
          
          <TextField 
            fullWidth
            variant="outlined"
            placeholder="Ejemplo: Goku, Vegeta, Freezer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ maxWidth: 500, mb: 3 }} // Añadimos margen inferior para separarlo de los botones
            color="primary"
          />

          {/* 👇 4. INSERTAMOS EL NUEVO COMPONENTE */}
          <AlignmentFilter 
            filterType={filterType} 
            onFilterChange={setFilterType} 
          />
        </Paper>

        <Grid container spacing={3}>
          {filteredCharacters.length > 0 ? (
            filteredCharacters.map((char) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={char.id}>
                <CharacterCard 
                  character={char} 
                  onSelect={(personaje) => setSelectedCharacter(personaje)} 
                />
              </Grid>
            ))
          ) : (
            <Box sx={{ width: '100%', textAlign: 'center', mt: 6 }}>
              <Typography variant="h6" color="error">
                No se detectaron niveles de Ki con esos filtros.
              </Typography>
            </Box>
          )}
        </Grid>

        <CharacterDetailModal 
          character={selectedCharacter} 
          open={selectedCharacter !== null}
          onClose={() => setSelectedCharacter(null)}
        />
      </Container>
    </ThemeProvider>
  );
}