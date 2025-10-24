'use client';

/**
 * Adrenal Washout Calculator Component
 *
 * Calculates APW and RPW from CT Hounsfield units
 * Maps to Flutter's AppAdrenalWashoutCalculator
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
import { AdrenalWashoutCalculator as AdrenalCalcService } from '@/lib/services/calculator';

export function AdrenalWashoutCalculator(): ReactNode {
  const [preContrast, setPreContrast] = useState<string>('');
  const [enhanced, setEnhanced] = useState<string>('');
  const [delayed, setDelayed] = useState<string>('');
  const [output, setOutput] = useState<string>('');

  const handleCalculate = (): void => {
    // Parse enhanced and delayed (required fields)
    const enhancedNum = parseFloat(enhanced);
    const delayedNum = parseFloat(delayed);

    if (isNaN(enhancedNum) || isNaN(delayedNum)) {
      setOutput('');
      return;
    }

    // Parse pre-contrast (optional field)
    const preContrastNum =
      preContrast.trim() === '' ? undefined : parseFloat(preContrast);

    try {
      const result = AdrenalCalcService.calculate({
        nc: preContrastNum,
        enh: enhancedNum,
        delayed: delayedNum,
      });
      setOutput(result);
    } catch (error) {
      setOutput('Error: ' + String(error));
    }
  };

  const handleReset = (): void => {
    setPreContrast('');
    setEnhanced('');
    setDelayed('');
    setOutput('');
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Adrenal CT Washout Calculator
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        {/* Left side - Input */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1.5}>
            <TextField
              fullWidth
              label="Pre-contrast (HU) (Optional)"
              placeholder="Pre-contrast (HU)"
              value={preContrast}
              onChange={(e) => setPreContrast(e.target.value)}
              type="number"
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <TextField
              fullWidth
              label="Enhanced (HU)"
              placeholder="e.g. 100"
              value={enhanced}
              onChange={(e) => setEnhanced(e.target.value)}
              type="number"
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <TextField
              fullWidth
              label="15 Minute Delayed (HU)"
              placeholder="e.g. 60"
              value={delayed}
              onChange={(e) => setDelayed(e.target.value)}
              type="number"
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Pre-contrast is optional. If provided, both APW and RPW will be calculated.
            </Typography>
            <Typography variant="caption" color="text.secondary">
              APW {'>'}60% or RPW {'>'}40% suggests adenoma over malignancy
            </Typography>
          </Stack>
        </Box>

        {/* Right side - Output and buttons */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1}>
            <TextField
              fullWidth
              label="Washout Result"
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
