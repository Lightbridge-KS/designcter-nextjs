'use client';

/**
 * AppBar with Theme Toggle Component
 *
 * Top navigation bar with theme switching functionality
 * Maps to Flutter's AppBarBundle component
 */

import { ReactNode } from 'react';
import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { Brightness5, DarkModeOutlined } from '@mui/icons-material';

interface AppBarWithThemeProps {
  title: string;
  onThemeToggle: () => void;
  isDarkMode: boolean;
}

export function AppBarWithTheme({
  title,
  onThemeToggle,
  isDarkMode,
}: AppBarWithThemeProps): ReactNode {
  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="toggle theme"
          onClick={onThemeToggle}
          sx={{ mr: 2 }}
        >
          {isDarkMode ? <DarkModeOutlined /> : <Brightness5 />}
        </IconButton>
        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
