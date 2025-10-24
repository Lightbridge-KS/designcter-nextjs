'use client';

/**
 * Input Design Fields Component
 *
 * Form fields for protocol generation parameters
 * Maps to Flutter's InputDesign component
 */

import { ReactNode, useState } from 'react';
import {
  TextField,
  Checkbox,
  FormControlLabel,
  Box,
} from '@mui/material';
import { getCurrentDate } from '@/lib/services/designcter';

export interface InputDesignValues {
  npoTime: string;
  egfrDate: string;
  egfrValue: string;
  renalPremed: string;
  allergyPremed: string;
  pregnancy: boolean;
  hasETT: boolean;
  hasC1: boolean;
  hasPrecaution: string;
  specialInst: string;
  refPhysicianName: string;
  refPhysicianTel: string;
}

interface InputDesignFieldsProps {
  onInputChanged: (values: InputDesignValues) => void;
  initialValues?: Partial<InputDesignValues>;
}

export function InputDesignFields({
  onInputChanged,
  initialValues,
}: InputDesignFieldsProps): ReactNode {
  const [values, setValues] = useState<InputDesignValues>({
    npoTime: initialValues?.npoTime || '',
    egfrDate: initialValues?.egfrDate || getCurrentDate(),
    egfrValue: initialValues?.egfrValue || '',
    renalPremed: initialValues?.renalPremed || '',
    allergyPremed: initialValues?.allergyPremed || '',
    pregnancy: initialValues?.pregnancy || false,
    hasETT: initialValues?.hasETT || false,
    hasC1: initialValues?.hasC1 || false,
    hasPrecaution: initialValues?.hasPrecaution || '',
    specialInst: initialValues?.specialInst || '',
    refPhysicianName: initialValues?.refPhysicianName || '',
    refPhysicianTel: initialValues?.refPhysicianTel || '',
  });

  const handleTextChange = (field: keyof InputDesignValues) => (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const newValues = { ...values, [field]: event.target.value };
    setValues(newValues);
    onInputChanged(newValues); // Notify parent immediately
  };

  const handleCheckboxChange = (field: keyof InputDesignValues) => (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const newValues = { ...values, [field]: event.target.checked };
    setValues(newValues);
    onInputChanged(newValues); // Notify parent immediately
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {/* Checkboxes Row */}
      <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={values.hasETT}
              onChange={handleCheckboxChange('hasETT')}
            />
          }
          label="ETT"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={values.hasC1}
              onChange={handleCheckboxChange('hasC1')}
            />
          }
          label="C1"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={values.pregnancy}
              onChange={handleCheckboxChange('pregnancy')}
            />
          }
          label="Pregnancy"
        />
      </Box>

      {/* eGFR Row */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <TextField
          fullWidth
          label="eGFR"
          value={values.egfrValue}
          onChange={handleTextChange('egfrValue')}
          size="small"
        />
        <TextField
          fullWidth
          label="eGFR Date"
          value={values.egfrDate}
          onChange={handleTextChange('egfrDate')}
          size="small"
        />
      </Box>

      {/* Premedication Row */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <TextField
          fullWidth
          label="Renal Premed"
          value={values.renalPremed}
          onChange={handleTextChange('renalPremed')}
          size="small"
        />
        <TextField
          fullWidth
          label="Allergy Premed"
          value={values.allergyPremed}
          onChange={handleTextChange('allergyPremed')}
          size="small"
        />
      </Box>

      {/* NPO time */}
      <TextField
        fullWidth
        label="NPO time"
        value={values.npoTime}
        onChange={handleTextChange('npoTime')}
        size="small"
      />

      {/* Precaution and Special Instruction Row */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <TextField
          fullWidth
          label="Precaution"
          value={values.hasPrecaution}
          onChange={handleTextChange('hasPrecaution')}
          size="small"
        />
        <TextField
          fullWidth
          label="Special Instruction"
          value={values.specialInst}
          onChange={handleTextChange('specialInst')}
          size="small"
        />
      </Box>

      {/* Ref physician name */}
      <TextField
        fullWidth
        label="Ref physician name"
        value={values.refPhysicianName}
        onChange={handleTextChange('refPhysicianName')}
        size="small"
      />

      {/* Ref physician tel */}
      <TextField
        fullWidth
        label="Ref physician tel"
        value={values.refPhysicianTel}
        onChange={handleTextChange('refPhysicianTel')}
        size="small"
      />
    </Box>
  );
}
