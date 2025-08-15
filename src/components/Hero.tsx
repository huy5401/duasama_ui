import { Box, Container, Grid, Typography, Stack, Button, styled } from "@mui/material"

export const Hero = () => {
  const LOGO_ALT = 'https://www.editorsvn.com/wp-content/uploads/2024/11/logowwed-1-e1730701466490.png'
  const CustomButton = styled(Button)({
    backgroundColor: 'rgb(240, 91, 97)',
    animation: 'pulse 1.2s infinite',
    fontWeight: 'bold',
    //transition: 'background-color 0.3s ease-in-out',
    borderRadius: '20px',
    '&:hover': {
      backgroundColor: 'rgb(220, 70, 75)',
    },
    '@keyframes pulse': {
      '0%': { transform: 'scale(1)' },
      '50%': { transform: 'scale(1.10)' },
      '100%': { transform: 'scale(1)' },
    },
  });


  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', height: {xs: '500px', sm: '550px', md: '600px'} }}>
      <Box
        component="video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0
        }}
      >
        <source src="/videoHome.mp4" type="video/mp4" />
      </Box>
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.5)",
          zIndex: 1
        }}
      />
      <Container sx={{ py: { xs: 6, md: 10 }, position: 'relative', zIndex: 2, height: '100%' }}>
        <Box sx={{ display: "flex", justifyContent: 'center', flexDirection: 'column', height: '100%', alignItems: 'center' }}>
          <Box component="img" src={LOGO_ALT} alt="Logo" sx={{ opacity: 0.9, width: {xs: '240px' , sm: '300px', md: '360px'} }} />
          <Typography variant="h2" sx={{
            fontFamily: "initial",
            fontWeight: 800,
            color: "rgb(255, 87, 87)",
            textShadow: 'rgb(0 0 0) 1px 2px 3px;',
            fontSize: {
              xs: '1.5rem', 
              sm: '2.5rem', 
              md: '3.5rem',
            }
          }}>
            REAL ESTATE & EDITING
          </Typography>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <CustomButton variant="contained" size="large">CONTACT US</CustomButton>
          </div>
        </Box>
      </Container>
    </Box>
  )
}