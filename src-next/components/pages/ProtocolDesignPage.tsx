'use client';

/**
 * Protocol Design Page Component
 *
 * Main page for protocol generation with responsive layout
 * Maps to Flutter's ProtocolDesignPage
 */

import { ReactNode, useState, useCallback } from 'react';
import { Box, Card, CardContent, Stack } from '@mui/material';
import { ThreeLevelDropdowns } from '../design/ThreeLevelDropdowns';
import { InputDesignFields, InputDesignValues } from '../design/InputDesignFields';
import { OutputDisplay } from '../design/OutputDisplay';
import { GenerateButton } from '../shared/GenerateButton';
import { CopyButton } from '../shared/CopyButton';
import { ResetButton } from '../shared/ResetButton';
import { Designer } from '@/lib/services/designcter';
import { ProtocolSelection } from '@/lib/types/ui.types';

export function ProtocolDesignPage(): ReactNode {
  const [protocolSelection, setProtocolSelection] = useState<ProtocolSelection>({
    category: null,
    exam: null,
    protocol: null,
  });
  const [inputValues, setInputValues] = useState<InputDesignValues>({
    npoTime: '',
    egfrDate: '',
    egfrValue: '',
    renalPremed: '',
    allergyPremed: '',
    pregnancy: false,
    hasETT: false,
    hasC1: false,
    hasPrecaution: '',
    specialInst: '',
    refPhysicianName: '',
    refPhysicianTel: '',
  });
  const [outputText, setOutputText] = useState<string>('');

  const isSelectionComplete = protocolSelection.protocol !== null;

  const handleSelectionChanged = useCallback((selection: ProtocolSelection): void => {
    setProtocolSelection(selection);
  }, []);

  const handleInputChanged = useCallback((values: InputDesignValues): void => {
    setInputValues(values);
  }, []);

  const handleGenerate = (): void => {
    if (!isSelectionComplete) return;

    try {
      const designer = new Designer({
        protocolId: protocolSelection.protocol!,
        npoTime: inputValues.npoTime,
        egfrDate: inputValues.egfrDate,
        egfrValue: inputValues.egfrValue,
        renalPremed: inputValues.renalPremed,
        allergyPremed: inputValues.allergyPremed,
        pregnancy: inputValues.pregnancy,
        hasETT: inputValues.hasETT,
        hasC1: inputValues.hasC1,
        hasPrecaution: inputValues.hasPrecaution,
        specialInst: inputValues.specialInst,
        refPhysicianName: inputValues.refPhysicianName,
        refPhysicianTel: inputValues.refPhysicianTel,
      });

      const template = designer.generate();
      setOutputText(template);
    } catch (error) {
      console.error('Error generating protocol:', error);
      setOutputText('Error generating protocol');
    }
  };

  const handleReset = (): void => {
    setProtocolSelection({
      category: null,
      exam: null,
      protocol: null,
    });
    setOutputText('');
    // Input fields will reset via key prop
  };

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        {/* Left side - Input form */}
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <ThreeLevelDropdowns
                  onSelectionChanged={handleSelectionChanged}
                  key={protocolSelection.category || 'dropdowns'}
                />
                <InputDesignFields
                  onInputChanged={handleInputChanged}
                  key={protocolSelection.protocol || 'inputs'}
                />
              </Stack>
            </CardContent>
          </Card>
        </Box>

        {/* Right side - Output and buttons */}
        <Box sx={{ flex: 1 }}>
          <Stack spacing={2}>
            <OutputDisplay outputText={outputText} />

            {/* Action buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <GenerateButton
                  onClick={handleGenerate}
                  disabled={!isSelectionComplete}
                />
                <CopyButton text={outputText} />
              </Box>
              <ResetButton onClick={handleReset} />
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
