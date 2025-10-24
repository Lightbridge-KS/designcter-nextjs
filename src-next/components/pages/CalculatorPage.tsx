'use client';

/**
 * Calculator Page Component
 *
 * Contains all 4 medical calculators in a vertical stack
 * Maps to Flutter's CalculatorPage
 */

import { ReactNode } from 'react';
import { Box, Divider } from '@mui/material';
import { MeanCalculator } from '../calculator/MeanCalculator';
import { ProstateVolumeCalculator } from '../calculator/ProstateVolumeCalculator';
import { SpineCalculator } from '../calculator/SpineCalculator';
import { AdrenalWashoutCalculator } from '../calculator/AdrenalWashoutCalculator';

export function CalculatorPage(): ReactNode {
  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <MeanCalculator />
        <Divider />

        <ProstateVolumeCalculator />
        <Divider />

        <SpineCalculator />
        <Divider />

        <AdrenalWashoutCalculator />
      </Box>
    </Box>
  );
}
