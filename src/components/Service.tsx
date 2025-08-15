import { Box, Container, Typography, Slider, Card, CardMedia, ImageList, ImageListItem, styled, Button, Grid } from "@mui/material"
import React, { useMemo } from "react"

export const Service = () => {
    const ImgListItemCus = styled(ImageListItem)({
        position: 'relative',
        img: {
            transition: 'transform 1s ease-in-out',
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
        },
        '&:hover img': {
            transform: 'scale(1.2)',
        },
        button: {
            position: 'absolute',
            left: '50%',
            bottom: '-30px',
            transform: 'translateX(-50%)',
            backgroundColor: '#FFF',
            color: '#333',
            fontWeight: 600,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            whiteSpace: 'nowrap'
        },
    });
    const CustomButton = styled(Button)<{ borderRadius?: string }>(({ borderRadius }) => ({
        backgroundColor: '#000',
        animation: 'pulse 1.2s infinite',
        fontWeight: 'bold',
        fontSize: '22px',
        color: '#FFF',
        borderRadius: borderRadius || '30px',
        padding: '10px 40px',
        '&:hover': {
            backgroundColor: '#333',
        },
        '@keyframes pulse': {
            '0%': { transform: 'scale(1)' },
            '50%': { transform: 'scale(1.10)' },
            '100%': { transform: 'scale(1)' },
        },
    }));
    const SERVICES = [
        { img: 'https://www.editorsvn.com/wp-content/uploads/2024/11/8d2a3334-20240524144326-hecmr.jpg', labelBtn: 'PHOTO EDITING' },
        { img: 'https://www.editorsvn.com/wp-content/uploads/2024/11/359917639_786526223473528_2166485239190093047_n-20240524144905-nr54a.jpg', labelBtn: 'DAY TO DUSK' },
        { img: 'https://www.editorsvn.com/wp-content/uploads/2024/11/00067-20240524145336-_swts.jpg', labelBtn: 'REMOVE OBJECT' },
        { img: 'https://www.editorsvn.com/wp-content/uploads/2024/11/00070-20240524145719-24ys7.jpg', labelBtn: 'VIRTUAL STAGING' },
        { img: 'https://www.editorsvn.com/wp-content/uploads/2024/11/01-20240524145911-544xe.jpg', labelBtn: 'FLOOR PLAN' },
        { img: 'https://www.editorsvn.com/wp-content/uploads/2024/11/80-maud-street-10-20240524142816-rxsn3-1.jpg', labelBtn: 'VIDEO EDITING' }
    ]

    const COURSES = [
        { key: 1, price: 5, skills: ['Adjusting Brightest And Contrast, Highlighting Features And Lightening Shadows', 'Replacing Outdoor Dusk Sky. Turning On Interior/Exterior Lighting And Pool/Garden Lights.'] },
        { key: 2, price: 0.8, skills: ['Free Test 3 Photos', 'Noise Reduction', 'White Balance, Contrast, Exposure, Lens Correction, Color Adjustments', 'Resizing, Cropping And Removing Background.', 'Removal Of Camera Flashes', 'Up To 12-24hrs Image Delivery'] },
        { key: 3, price: 0.7, skills: ['Color Correction.', 'Brightest/Contract Adjustment.', 'Add Green Grass, Trees, And Small Objects Like Lamp, Chair Or Table…', 'Complete Details For Unfinished Property.', 'Resizing, Cropping And Removing Background.', 'Up To 12-24hrs Image Delivery'] }
    ]

    return (
        <Container sx={{ py: 2 }}>
            <Box textAlign='center'>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, fontFamily: "'Bungee', sans-serif", py: 1, px: 15, borderBottom: '3px solid #333' }}>SERVICES</Typography>
                </Box>
                <Grid container spacing={8} sx={{ overflow: 'visible' }}>
                    {SERVICES.map((item, index) => (
                        <Grid size={{xs: 12, sm: 6, md: 4}} key={index}>
                            <ImgListItemCus key={index} sx={{ my: 0 }}>
                                <Box sx={{ overflow: 'hidden', height: '100%' }}>
                                    <img
                                        src={item.img}
                                        alt={`img ${index}`}
                                        loading="lazy"
                                    />
                                </Box>
                                <Button size="large" sx={{ px: 8, py: 3, fontSize: '12px' }}>{item.labelBtn}</Button>
                            </ImgListItemCus>
                        </Grid>
                    ))}
                </Grid>
            </Box>
            <Box textAlign='center' sx={{ py: 6, pt: 8 }}>
                <CustomButton>CONNECT WITH US NOW</CustomButton>
            </Box>
            <Grid container spacing={8} columns={{ xs: 1, sm: 2, md: 3 }} alignItems="stretch">
                {
                    COURSES.map(item => (
                        <Grid size={1} key={item.key} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, py: 2, color: '#FFF', backgroundColor: '#ffc14a', textAlign: 'center' }}>PHOTOEDITING</Typography>
                            <Box sx={{ border: '1px solid #000', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <Typography variant="h4" sx={{ fontWeight: 600, py: 4, color: '#0a67e9', textAlign: 'center', borderBottom: '1px solid #000' }}>FROM {item.price}$</Typography>
                                <Box p={2}>
                                    {
                                        item.skills.map((skill, index) => (
                                            <Typography variant="h6" sx={{ py: 2, borderBottom: index !== item.skills.length - 1 ? "2px dashed #000" : "none" }}>
                                                <img src="https://s.w.org/images/core/emoji/15.0.3/svg/25b6.svg" width={18} style={{ marginRight: '5px' }} />
                                                {skill}
                                            </Typography>

                                        ))
                                    }
                                </Box>
                                <Box sx={{ display: "flex", flexDirection: 'column', justifyContent: 'end', flex: 1, py: 2, alignItems: 'center' }}>
                                    <CustomButton borderRadius="10px" sx={{ px: 10 }}>CONTACT</CustomButton>
                                </Box>
                            </Box>
                        </Grid>
                    ))
                }
            </Grid>
        </Container>
    )
}