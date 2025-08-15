import { Container, Typography, Grid, Paper, Box } from "@mui/material"

export const WhoWeAre = () => {
  const STATS = [
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/picture-300x300.png', label: 'Picture/Day', value: '2500' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/client-300x300.png', label: 'Customers', value: '120' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/heart-1-300x300.png', label: 'Followers', value: '1240' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/satisfied.png', label: 'Satisfied', value: '90' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/thumb-up.png', label: 'Likes', value: '3595' },
  ]
  return (
    <Box sx={{ py: { xs: 2, md: 4 }, textAlign: 'center', display: "flex", alignItems: 'center', flexDirection: 'column', gap: '12px' }}>
      <Typography variant="h4" sx={{fontWeight: 700, fontFamily: "'Sriracha', cursive"}}>WHO WE ARE?</Typography>
      <Typography color="text.secondary" sx={{fontFamily: 'cursive'}}>
        Hello everyone. We are editors from Vietnam providing professional real estate photo editing services. Our real estate photo editing services are fast and affordable. We make your real estate photos stand out with our editing services.
      </Typography>

      <Box sx={{display: 'flex', justifyContent: 'space-evenly', width: '100%'}}>
        {STATS.map((s, i) => (
          <Box>
            <Box component="img" src={s.icon} alt={s.label} sx={{ width: 40, mb: 1 }} />
            <Typography variant="body2" color="#000" sx={{fontWeight: 600}}>{s.label}</Typography>
            <Typography sx={{fontWeight: 700, fontSize: '30px'}} color="rgb(240, 91, 97)">{s.value}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}