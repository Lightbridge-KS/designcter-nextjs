'use client';

/**
 * Output Display Component
 *
 * Displays generated protocol template in a readonly text field
 */

import { ReactNode } from 'react';
import { Card, CardContent, TextField } from '@mui/material';

interface OutputDisplayProps {
  outputText: string;
}

export function OutputDisplay({ outputText }: OutputDisplayProps): ReactNode {
  return (
    <Card>
      <CardContent>
        <TextField
          fullWidth
          multiline
          rows={23}
          value={outputText}
          placeholder="Generated protocol will appear here..."
          InputProps={{
            readOnly: true,
            style: {
              fontFamily: 'monospace',
              fontSize: '14px',
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
