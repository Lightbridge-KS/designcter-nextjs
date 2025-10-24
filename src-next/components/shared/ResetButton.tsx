'use client';

/**
 * Reset Button Component
 *
 * Reusable button for resetting forms and clearing inputs
 */

import { ReactNode } from 'react';
import { Button } from '@mui/material';
import { Refresh } from '@mui/icons-material';

interface ResetButtonProps {
  onClick: () => void;
}

export function ResetButton({ onClick }: ResetButtonProps): ReactNode {
  return (
    <Button
      variant="outlined"
      startIcon={<Refresh />}
      onClick={onClick}
    >
      Reset
    </Button>
  );
}
