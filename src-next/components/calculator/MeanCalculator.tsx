'use client';

/**
 * Mean Calculator Component
 *
 * Calculates mean from comma/space-separated numbers
 * Maps to Flutter's AppMeanCalculator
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
import { MeanCalculator as MeanCalcService } from '@/lib/services/calculator';

export function MeanCalculator(): ReactNode {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');

  const handleCalculate = (): void => {
    const result = MeanCalcService.calculateFromString(input);
    setOutput(result);
  };

  const handleReset = (): void => {
    setInput('');
    setOutput('');
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Mean Calculator
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        {/* Left side - Input */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1}>
            <TextField
              fullWidth
              label="Numbers to calculate"
              placeholder="e.g. 1.1 1.2"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Use spaces or comma to separate numbers (e.g. 1.1 1.2)
            </Typography>
          </Stack>
        </Box>

        {/* Right side - Output and buttons */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1}>
            <TextField
              fullWidth
              label="Mean"
              value={output}
              InputProps={{ readOnly: true }}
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
