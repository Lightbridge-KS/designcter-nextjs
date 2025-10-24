'use client';

/**
 * Prostate Volume Calculator Component
 *
 * Calculates prostate volume from 3 perpendicular diameters
 * Maps to Flutter's AppProstateVolumeCalculator
 */

import { ReactNode, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Stack,
} from '@mui/material';
import { GenerateButton } from '../shared/GenerateButton';
import { CopyButton } from '../shared/CopyButton';
import { ResetButton } from '../shared/ResetButton';
import { VolumeCalculator } from '@/lib/services/calculator';

export function ProstateVolumeCalculator(): ReactNode {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');

  const handleCalculate = (): void => {
    const result = VolumeCalculator.prostateFromString(input);
    setOutput(result);
  };

  const handleReset = (): void => {
    setInput('');
    setOutput('');
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Prostate Volume
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        {/* Left side - Input */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1}>
            <TextField
              fullWidth
              label="Diameters in 3 planes (cm)"
              placeholder="e.g. 4.4 4.5 4.6"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Input perpendicular diameters (cm) in 3 planes, separated by spaces or comma (e.g. 4.4
              4.5 4.6)
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Normal ({'{<'}25 ml), Prominent (25-40 ml), Enlarged ({'>'}40 ml)
            </Typography>
          </Stack>
        </Box>

        {/* Right side - Output and buttons */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1}>
            <TextField
              fullWidth
              label="Prostate Volume"
              value={output}
              InputProps={{ readOnly: true }}
              multiline
              rows={3}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <GenerateButton onClick={handleCalculate} />
                <CopyButton text={output} />
              </Box>
              <ResetButton onClick={handleReset} />
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
