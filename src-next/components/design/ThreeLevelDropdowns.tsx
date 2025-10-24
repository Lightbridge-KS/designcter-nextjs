'use client';

/**
 * Three-Level Cascading Dropdowns Component
 *
 * Handles hierarchical protocol selection: Category → Exam → Protocol
 * Maps to Flutter's ThreeLevelDropdowns component
 */

import { ReactNode, useState } from 'react';
import { FormControl, InputLabel, Select, MenuItem, Box, SelectChangeEvent } from '@mui/material';
import { CHOICE_ID_MAP, ID_DISPLAY_MAP } from '@/lib/services/designcter';
import { ProtocolSelection } from '@/lib/types/ui.types';

interface ThreeLevelDropdownsProps {
  onSelectionChanged: (selection: ProtocolSelection) => void;
  initialSelection?: ProtocolSelection;
}

export function ThreeLevelDropdowns({
  onSelectionChanged,
  initialSelection,
}: ThreeLevelDropdownsProps): ReactNode {
  const [category, setCategory] = useState<string>(initialSelection?.category || '');
  const [exam, setExam] = useState<string>(initialSelection?.exam || '');
  const [protocol, setProtocol] = useState<string>(initialSelection?.protocol || '');

  // Get available options for each level
  const categories = Object.keys(CHOICE_ID_MAP);
  const exams = category ? Object.keys(CHOICE_ID_MAP[category] || {}) : [];
  const protocols = category && exam ? (CHOICE_ID_MAP[category]?.[exam] || []) : [];

  const handleCategoryChange = (event: SelectChangeEvent<string>): void => {
    const newCategory = event.target.value;
    setCategory(newCategory);
    setExam(''); // Reset dependent selections
    setProtocol('');

    // Notify parent immediately
    onSelectionChanged({
      category: newCategory || null,
      exam: null,
      protocol: null,
    });
  };

  const handleExamChange = (event: SelectChangeEvent<string>): void => {
    const newExam = event.target.value;
    setExam(newExam);
    setProtocol(''); // Reset dependent selection

    // Notify parent immediately
    onSelectionChanged({
      category: category || null,
      exam: newExam || null,
      protocol: null,
    });
  };

  const handleProtocolChange = (event: SelectChangeEvent<string>): void => {
    const newProtocol = event.target.value;
    setProtocol(newProtocol);

    // Notify parent immediately
    onSelectionChanged({
      category: category || null,
      exam: exam || null,
      protocol: newProtocol || null,
    });
  };

  const getDisplayName = (id: string): string => {
    return ID_DISPLAY_MAP[id] || id;
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      {/* Category Dropdown */}
      <FormControl fullWidth>
        <InputLabel id="category-label">Category</InputLabel>
        <Select
          labelId="category-label"
          value={category}
          onChange={handleCategoryChange}
          label="Category"
          MenuProps={{ autoFocus: false }}
        >
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {getDisplayName(cat)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Exam Dropdown */}
      <FormControl fullWidth disabled={!category}>
        <InputLabel id="exam-label">Exam</InputLabel>
        <Select
          labelId="exam-label"
          value={exam}
          onChange={handleExamChange}
          label="Exam"
          MenuProps={{ autoFocus: false }}
        >
          {exams.map((examId) => (
            <MenuItem key={examId} value={examId}>
              {getDisplayName(examId)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Protocol Dropdown */}
      <FormControl fullWidth disabled={!exam}>
        <InputLabel id="protocol-label">Protocol</InputLabel>
        <Select
          labelId="protocol-label"
          value={protocol}
          onChange={handleProtocolChange}
          label="Protocol"
          MenuProps={{ autoFocus: false }}
        >
          {protocols.map((protocolId) => (
            <MenuItem key={protocolId} value={protocolId}>
              {getDisplayName(protocolId)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
