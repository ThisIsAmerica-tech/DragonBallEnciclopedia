import { Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';
import { type Character } from './types';

interface Props {
  character: Character;
  onSelect: (character: Character) => void; 
}

export default function CharacterCard({ character, onSelect }: Props) {
  return (
    <Card sx={{ maxWidth: 300, margin: 'auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="300"
        image={character.image}
        alt={character.name}
        sx={{ objectFit: 'contain', padding: 2 }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
          {character.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Raza: {character.race}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" fullWidth onClick={() => onSelect(character)}>
          Ver Detalles
        </Button>
      </CardActions>
    </Card>
  );
}