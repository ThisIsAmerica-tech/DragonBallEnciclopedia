import { Dialog, DialogTitle, DialogContent, Typography, Box, Chip } from '@mui/material';
import { type Character } from './types';

interface Props {
  character: Character | null;
  open: boolean;
  onClose: () => void;
}

export default function CharacterDetailModal({ character, open, onClose }: Props) {
  if (!character) return null;

  return (
    // Corregido: maxWidth con 'W' mayúscula
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.5rem' }}>
        {character.name}
      </DialogTitle>
      <DialogContent dividers>
        {/* Corregido: Propiedades movidas dentro de sx */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <img src={character.image} alt={character.name} style={{ height: '250px', objectFit: 'contain' }} />
          
          {/* Corregido: Propiedades movidas dentro de sx */}
          <Box sx={{ display: 'flex', gap: 2, my: 1 }}>
            <Chip label={`Ki Base: ${character.ki}`} color="primary" variant="outlined" />
            <Chip label={`Ki Máximo: ${character.maxKi}`} color="error" />
          </Box>

          <Typography variant="body1" align="justify" sx={{ mt: 1 }}>
            {character.description}
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  );
}