import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './App.css';
import { Box, Container, createTheme, PaletteMode, ThemeProvider } from '@mui/material';

import getDesignTheme from './theme';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Footer } from './components/Footer';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Hero } from './components/Hero';

function App() {
  const [mode, setMode] = useState<PaletteMode>('light')
  const theme = useMemo(() => getDesignTheme(mode), [mode])
  const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    }, [pathname]);

    return null;
  };
  return (
    <ThemeProvider theme={theme}>
      <Box bgcolor={"background.default"} color={"text.primary"}>
        <Router>
          <ScrollToTop />
          <Header />
          <Hero />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />

          </Routes>
          <Container>
            <Box id="footer">
              <Footer />
            </Box>
          </Container>
        </Router>
      </Box>
    </ThemeProvider>
  );
}

export default App;
