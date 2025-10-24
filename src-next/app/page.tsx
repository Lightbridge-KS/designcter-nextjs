'use client';

/**
 * DesignCTER Main Page
 *
 * Medical imaging protocol generator for emergency departments
 * Client-side rendered app with tab navigation
 */

import { useState } from 'react';
import { Box } from '@mui/material';
import { AppThemeProvider, useAppTheme } from '@/lib/theme/ThemeProvider';
import { AppBarWithTheme } from '@/components/layout/AppBarWithTheme';
import { BottomNav } from '@/components/layout/BottomNav';
import { ProtocolDesignPage } from '@/components/pages/ProtocolDesignPage';
import { CalculatorPage } from '@/components/pages/CalculatorPage';
import { TabType } from '@/lib/types/ui.types';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<TabType>('design');
  const { toggleTheme, isDarkMode } = useAppTheme();

  const getPageTitle = (): string => {
    return currentTab === 'design' ? 'Design CTER Protocol' : 'Radiology Calculator';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBarWithTheme
        title={getPageTitle()}
        onThemeToggle={toggleTheme}
        isDarkMode={isDarkMode}
      />

      <Box sx={{ flex: 1, overflow: 'auto' }}>
        {currentTab === 'design' ? <ProtocolDesignPage /> : <CalculatorPage />}
      </Box>

      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </Box>
  );
}

export default function Home() {
  return (
    <AppThemeProvider>
      <AppContent />
    </AppThemeProvider>
  );
}
