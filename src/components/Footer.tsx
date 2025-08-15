import { Box, Container, Grid, Typography, Stack, Link, IconButton, InputBase, Paper } from "@mui/material"
import { Facebook, Home as HomeIcon, Instagram, Mail as MailIcon, MailOutline, Public as PublicIcon, Twitter } from "@mui/icons-material"
export const Footer = () => {
  return (
    <Box sx={{ py: 6 }}>
      <Grid container spacing={4}>
        <Grid size={{xs: 12, sm: 12, md: 5}}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>INFORMATION AND CONTACT ADDRESS</Typography>
          <Stack spacing={1} color='#051f4d'>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <HomeIcon sx={{ fontSize: 28 }} />
              <Typography>Address: 77C, P. Phùng Khoang, Trung Văn, Nam Từ Liêm, Hà Nội, Việt Nam</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MailIcon sx={{ fontSize: 25 }} />
              <Typography>Email: duasamavn@gmail.com</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PublicIcon sx={{ fontSize: 25 }} />
              <Typography>Website: https://www.editorsvn.com</Typography>
            </Box>
          </Stack>
          <Typography variant="h6" sx={{ fontWeight: 600 }} mb={3} mt={5}>CUSTOMER SERVICE</Typography>
          <Stack spacing={1} color='#051f4d' mb={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <img src="https://www.editorsvn.com/wp-content/uploads/2024/11/4.svg" width={26} height={26} />
              <Typography>Returns & Shipping Policy</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <img src="https://www.editorsvn.com/wp-content/uploads/2024/11/5.svg" width={20} height={20} />
              <Typography>Terms of Use</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <img src="https://www.editorsvn.com/wp-content/uploads/2024/11/6.svg" width={24} height={24} />
              <Typography>Privacy Policy</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <img src="https://www.editorsvn.com/wp-content/uploads/2024/11/7.svg" width={24} height={24} />
              <Typography>Contact Us</Typography>
            </Box>
          </Stack>
          <img src="https://www.editorsvn.com/wp-content/uploads/2024/11/aaaaa.png" />
        </Grid>
        <Grid size={{xs: 12, sm: 12, md: 7}}>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.1113070831784!2d105.7906327762177!3d20.988174880650924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad00608da057%3A0x32dd67377b011013!2zY8O0bmcgdHkgZOG7qWEgU0FtYQ!5e0!3m2!1svi!2s!4v1755246202990!5m2!1svi!2s"
            width="100%"
            height="450"
            loading="lazy"
            style={{ border: 'none' }}
            allowFullScreen
          >
          </iframe>
          <Box py={4}>
            <Typography color="text.secondary">Log in to receive the latest information and exclusive offers.</Typography>
            <Paper
              component="form"
              sx={{ display: 'flex', alignItems: 'center', border: '1px solid #333', my: 2 }}
            >
              <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder="Email"
                inputProps={{ 'aria-label': 'email' }}
              />
              <IconButton sx={{ p: '10px' }} aria-label="mail">
                <MailIcon />
              </IconButton>
            </Paper>
            <Box>
              <IconButton aria-label="fb">
                <Facebook />
              </IconButton>
              <IconButton aria-label="insta">
                <Instagram />
              </IconButton>
              <IconButton aria-label="twitter">
                <Twitter />
              </IconButton>
              <IconButton aria-label="mail">
                <MailOutline />
              </IconButton>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}