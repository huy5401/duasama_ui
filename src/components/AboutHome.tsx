import { Container, Typography, Box, Grid } from "@mui/material";

export const AboutHome = () => {
  return (
    <Box
      sx={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url('https://www.editorsvn.com/wp-content/uploads/2024/11/122e1f6c-4eeb-4cef-a4cd-052a01b0961c.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        py: 3,
      }}
    >
      <Container>
        <Grid container spacing={2} px={4}>
          {/* Cột trái - Ảnh chân dung */}
          <Grid sx={{ display: "flex", flexDirection: 'column', gap: 2, alignItems: 'center' }} size={{xs: 12, sm: 6, md: 6}}>
            <img
              src="https://www.editorsvn.com/wp-content/uploads/2024/11/111-20240711032149-m3cwf.png"
              alt="About Us"
              style={{
                width: '100%',
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
            <Typography fontStyle="italic" color="text.secondary" sx={{ textDecoration: "underline", fontSize: '20px' }} textAlign='center'>
              Mr.Dứa
            </Typography>
          </Grid>

          {/* Cột phải - Nội dung */}
          <Grid sx={{ display: 'flex', flexDirection: 'column', gap: '20px'}} size={{xs: 12, sm: 6, md: 6}}>
            <Typography variant="h5" fontWeight={550} fontStyle="italic" sx={{ textDecoration: "underline" }}>
              ABOUT US
            </Typography>
            <Typography sx={{ fontFamily: 'cursive' }}>
              Are you looking for an outsourcing photo editing team – a dependable partner who help you grow your real estate photo editing services business 24 hours a day, seven days a week?
              Dứa sama – a perfect partner – will accompany you in your business growth journey
            </Typography>
            <Typography sx={{ fontFamily: 'cursive' }}>
              There are many real estate photo editing companies but Dứa sama will be the best destination for real estate photo enhancement property because nobody could beat us with quick turnaround time and affordable pricing for your clients and your bottom line.
            </Typography>
            <Typography sx={{ fontFamily: 'cursive' }}>
              Our photo editing services caters to Clients all over the world, including USA, Australia, UK, Norway, Canada … In order to make each Customer happy and content, we offer 100% satisfaction with our unlimited change or revisions guarantee. We keep editing photo until a Client gets satisfied.
            </Typography>
            <Typography sx={{ fontFamily: 'cursive' }}>
              Our criteria:
            </Typography>
            <Typography sx={{ fontFamily: 'cursive' }}>
              We don’t take the photos but we sure can make them look good. We can retouch, make things disappear or in simple terms, make you look good. Ensuring your photo editing experience is always top notch. Bring your real estate photos to a new level. That is our promise
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
