/**
 * MUI Theme Configuration for DesignCTER
 *
 * Matches the Flutter app's brown/salmon Material Design theme
 */

import { createTheme, Theme } from '@mui/material/styles';

/**
 * Creates MUI theme with light/dark mode variants
 * Matches Flutter's MaterialTheme brown color scheme
 */
export function createAppTheme(mode: 'light' | 'dark'): Theme {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#BCAAA4' : '#8D6E63', // Brown
        light: '#EFEBE9',
        dark: '#6D4C41',
      },
      secondary: {
        main: mode === 'light' ? '#CE93D8' : '#AB47BC', // Purple accent
        light: '#F3E5F5',
        dark: '#8E24AA',
      },
      background: {
        default: mode === 'light' ? '#FFF' : '#121212',
        paper: mode === 'light' ? '#FAFAFA' : '#1E1E1E',
      },
    },
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h5: {
        fontWeight: 700,
      },
      h6: {
        fontWeight: 700,
      },
      button: {
        textTransform: 'none', // Keep button text in normal case
      },
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: mode === 'light' ? '#FFCCBC' : '#D7CCC8',
            color: mode === 'light' ? '#000000DE' : '#000000DE',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
    },
  });
}
