import { Box, Container, Typography, ImageListItem, styled, Grid } from "@mui/material"

export const Projects = () => {
    const ImgListItemCus = styled(ImageListItem)({
        overflow: 'hidden',
        img: {
            opacity: 0,
            transition: 'transform 1s ease-in-out'
        },
        '&:hover img': {
            transform: 'scale(1.2)',
        },
        '& img': {
            animation: 'slideIn 2s ease forwards',
        },
        '@keyframes slideIn': {
            '0%': {
                transform: 'translateX(-120px)',
                opacity: 0,
            },
            '100%': {
                transform: 'translateX(0)',
                opacity: 1,
            },
        },
    })
    const PROJECTS = [
        '/assets/images/home/proj/home_proj_img1.jpg',
        '/assets/images/home/proj/home_proj_img2.jpg',
        '/assets/images/home/proj/home_proj_img3.jpg',
        '/assets/images/home/proj/home_proj_img4.jpg',
    ]

    return (
        <Container sx={{ py: 2 }}>
            <Box textAlign='center'>
                <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: "'Bungee', sans-serif", py: 1 }}>PROJECTS IMAGES</Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    “With a commitment to prioritize quality, we are confident in our high-quality products.”
                </Typography>
                <Grid container spacing={3}>
                    {PROJECTS.map((item, index) => (
                        <Grid key={index} size={{ xs: 12, sm: 6, md: 6 }}>
                            <ImgListItemCus>
                                <img
                                    src={item}
                                    alt={`img ${index}`}
                                    loading="lazy"
                                    style={{
                                        animationDelay: `${index * 0.3}s`
                                    }}
                                />
                            </ImgListItemCus>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Container>
    )
}