import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';
import './index.css';

const theme = createTheme({
  palette: { mode: 'dark', primary: { main: '#45a7ff' }, background: { default: '#07152d', paper: '#0d2040' }, text: { primary: '#f5f8ff', secondary: '#aab9d2' } },
  typography: { fontFamily: 'DM Sans, sans-serif', h1: { fontFamily: 'Manrope, sans-serif', fontWeight: 800 }, h2: { fontFamily: 'Manrope, sans-serif', fontWeight: 800 }, h3: { fontFamily: 'Manrope, sans-serif', fontWeight: 800 }, button: { textTransform: 'none', fontWeight: 700 } },
  shape: { borderRadius: 14 }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><ThemeProvider theme={theme}><CssBaseline /><App /></ThemeProvider></React.StrictMode>
);
