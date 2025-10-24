'use client';

/**
 * Copy Button Component
 *
 * IconButton with clipboard copy functionality and snackbar feedback
 */

import { ReactNode, useState } from 'react';
import { IconButton, Snackbar } from '@mui/material';
import { ContentCopy } from '@mui/icons-material';

interface CopyButtonProps {
  text: string;
  disabled?: boolean;
}

export function CopyButton({ text, disabled = false }: CopyButtonProps): ReactNode {
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);

  const handleCopy = async (): Promise<void> => {
    if (!text || text.trim() === '') return;

    try {
      await navigator.clipboard.writeText(text);
      setSnackbarOpen(true);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const handleSnackbarClose = (): void => {
    setSnackbarOpen(false);
  };

  const isDisabled = disabled || !text || text.trim() === '';

  return (
    <>
      <IconButton
        onClick={handleCopy}
        disabled={isDisabled}
        aria-label="copy to clipboard"
      >
        <ContentCopy />
      </IconButton>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        message="Copied to clipboard"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </>
  );
}
