import { Box, Container, Typography, Slider, Card, CardMedia, ImageList, ImageListItem, styled, Grid } from "@mui/material"
import React, { useMemo } from "react"

export const Projects = () => {
    const ImgListItemCus = styled(ImageListItem)({
        overflow: 'hidden',
        img: {
            transition: 'transform 1s ease-in-out',
        },
        '&:hover img': {
            transform: 'scale(1.2)',
        },
    })
    const PROJECTS = [
        'https://www.editorsvn.com/wp-content/uploads/2024/11/11-20240524142353-vlhbx.jpg',
        'https://www.editorsvn.com/wp-content/uploads/2024/11/14-scaley-close-1-20240524142559-m8hpv.jpg',
        'https://www.editorsvn.com/wp-content/uploads/2024/11/76-mount-moogerah-dr-10-20240524142715-cgk37.jpg',
        'https://www.editorsvn.com/wp-content/uploads/2024/11/80-maud-street-10-20240524142816-rxsn3.jpg',
    ]

    return (
        <Container sx={{ py: 2 }}>
            <Box textAlign='center'>
                <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: "'Bungee', sans-serif", py: 1 }}>PROJECTS IMAGES</Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    “With a commitment to prioritize quality, we are confident in our high-quality products.”
                </Typography>
                <Grid container spacing={2}>
                    {PROJECTS.map((item, index) => (
                        <Grid key={index} size={{xs: 12, sm: 6, md: 6}}>
                            <ImgListItemCus>
                                <img
                                    src={item}
                                    alt={`img ${index}`}
                                    loading="lazy"
                                />
                            </ImgListItemCus>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Container>
    )
}