'use client';

/**
 * Spine Height Loss Calculator Component
 *
 * Calculates compression fracture severity from vertebral heights
 * Maps to Flutter's AppSpineCalculator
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
import { SpineCalculator as SpineCalcService } from '@/lib/services/calculator';

export function SpineCalculator(): ReactNode {
  const [normalHeight, setNormalHeight] = useState<string>('');
  const [collapsedHeight, setCollapsedHeight] = useState<string>('');
  const [output, setOutput] = useState<string>('');

  const handleCalculate = (): void => {
    const result = SpineCalcService.spineHeightLossFromString({
      normalCm: normalHeight,
      collapsedCm: collapsedHeight,
    });
    setOutput(result);
  };

  const handleReset = (): void => {
    setNormalHeight('');
    setCollapsedHeight('');
    setOutput('');
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Spine Height Loss
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        {/* Left side - Input */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1.5}>
            <TextField
              fullWidth
              label="Normal height (cm)"
              placeholder="Normal height in cm"
              value={normalHeight}
              onChange={(e) => setNormalHeight(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <TextField
              fullWidth
              label="Collapsed height (cm)"
              placeholder="Collapsed height in cm"
              value={collapsedHeight}
              onChange={(e) => setCollapsedHeight(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleCalculate();
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Input height in centimeter and use two values to calculate mean height, separated by
              spaces or comma (e.g. 10 12)
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Mild (20-25%), Moderate (25-40%), Severe ({'>'}40%)
            </Typography>
          </Stack>
        </Box>

        {/* Right side - Output and buttons */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={1}>
            <TextField
              fullWidth
              label="Height loss"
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
