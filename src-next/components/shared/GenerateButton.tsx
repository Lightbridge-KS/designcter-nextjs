'use client';

/**
 * Generate Button Component
 *
 * Reusable button for triggering protocol/calculator generation
 */

import { ReactNode } from 'react';
import { Button } from '@mui/material';
import { Create } from '@mui/icons-material';

interface GenerateButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function GenerateButton({ onClick, disabled = false }: GenerateButtonProps): ReactNode {
  return (
    <Button
      variant="contained"
      startIcon={<Create />}
      onClick={onClick}
      disabled={disabled}
      sx={{
        backgroundColor: disabled ? undefined : 'grey.300',
        color: disabled ? undefined : 'black',
        '&:hover': {
          backgroundColor: 'grey.400',
        },
      }}
    >
      Generate
    </Button>
  );
}
