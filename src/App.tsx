import React, { useMemo, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css';
import { Box, Container, createTheme, PaletteMode, ThemeProvider } from '@mui/material';

import getDesignTheme from './theme';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { AboutHome } from './components/AboutHome';
import { Footer } from './components/Footer';
import { About } from './pages/About';

function App() {
  const [mode, setMode] = useState<PaletteMode>('light')
  const theme = useMemo(() => getDesignTheme(mode), [mode])
  return (
    <ThemeProvider theme={theme}>
      <Box bgcolor={"background.default"} color={"text.primary"}>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            {/* <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} /> */}
          </Routes>
          <Container>
            <Footer />
          </Container>
        </Router>
      </Box>
    </ThemeProvider>
  );
}

export default App;
