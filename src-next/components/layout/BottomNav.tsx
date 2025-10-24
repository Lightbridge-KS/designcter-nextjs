'use client';

/**
 * Bottom Navigation Component
 *
 * Tab navigation between Design and Calculate pages
 * Maps to Flutter's NavigationBar component
 */

import { ReactNode } from 'react';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { BrushRounded, CalculateRounded } from '@mui/icons-material';
import { TabType } from '@/lib/types/ui.types';

interface BottomNavProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNav({ currentTab, onTabChange }: BottomNavProps): ReactNode {
  const handleChange = (_event: React.SyntheticEvent, newValue: TabType): void => {
    onTabChange(newValue);
  };

  return (
    <Paper
      sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }}
      elevation={3}
    >
      <BottomNavigation value={currentTab} onChange={handleChange}>
        <BottomNavigationAction
          label="Design"
          value="design"
          icon={<BrushRounded />}
        />
        <BottomNavigationAction
          label="Calculate"
          value="calculate"
          icon={<CalculateRounded />}
        />
      </BottomNavigation>
    </Paper>
  );
}
