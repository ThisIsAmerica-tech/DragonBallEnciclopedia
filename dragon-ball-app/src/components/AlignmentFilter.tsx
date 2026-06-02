import { ToggleButton, ToggleButtonGroup, Box } from '@mui/material';

interface Props {
  filterType: string;
  onFilterChange: (newFilter: string) => void;
}

export default function AlignmentFilter({ filterType, onFilterChange }: Props) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
      <ToggleButtonGroup
        color="primary"
        value={filterType}
        exclusive
        // Le ponemos el guion bajo a _event para quitar la advertencia
        onChange={(_event, newValue) => {
          if (newValue !== null) {
            onFilterChange(newValue);
          }
        }}
        sx={{ backgroundColor: 'background.paper' }}
      >
        {/* Corregido el fontWeight con la W mayúscula */}
        <ToggleButton value="Todos" sx={{ px: 4, fontWeight: 'bold' }}>
          Todos
        </ToggleButton>
        <ToggleButton value="Buenos" sx={{ px: 4, fontWeight: 'bold' }}>
          Guerreros Z
        </ToggleButton>
        <ToggleButton value="Villanos" sx={{ px: 4, fontWeight: 'bold' }}>
          Villanos
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}