import { Container, Typography, Box, Grid } from "@mui/material";

export const About = () => {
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
                <Typography variant="h4" sx={{ fontWeight: 500, fontFamily: "'Sriracha', sans-serif", py: 3 }} textAlign='center'>Introducing Myself</Typography>
                <Grid container spacing={2} px={6} py={2}>
                    {/* Cột trái - Ảnh chân dung */}
                    <Grid sx={{ display: "flex", flexDirection: 'column', gap: 2, alignItems: 'center' }} size={{ xs: 12, sm: 6, md: 6 }}>
                        <Box px={{ xs: 4, sm: 6, md: 8 }}>
                            <img
                                src="https://www.editorsvn.com/wp-content/uploads/2024/11/111-20240711032149-m3cwf.png"
                                alt="About Us"
                                style={{
                                    width: '100%',
                                    borderRadius: "8px",
                                    objectFit: "cover",
                                }}
                            />

                        </Box>
                        <Typography fontStyle="italic" color="text.secondary" sx={{ textDecoration: "underline", fontSize: '20px' }} textAlign='center'>
                            Mr.Dứa
                        </Typography>
                    </Grid>

                    {/* Cột phải - Nội dung */}
                    <Grid sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }} size={{ xs: 12, sm: 6, md: 6 }}>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            Hello everyone,
                        </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            I’m delighted to share with you an important aspect of our work here at Dưasama. We’re not just a photo editing business; we’re passionate creators, mental explorers, and trusted partners of individuals and organizations in the real estate industry.            </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            When we talk about real estate, we’re talking about emotions, dreams, and opportunities. The image of a home is not just about the physical structure; it’s about the feeling, about the ideal living space that every customer desires.                        </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            At Dưasama, we understand the maximum value of images in attracting attention and making a strong impression. We don’t just edit photos; we use dedication and professionalism to create the best real estate photos.
                        </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            We don’t just focus on making homes sharp and appealing; we also want to depict the depth of space, the emotions that each home brings. That’s our mission: to bring homes to life, to create a connection between buyers and their homes, and to support all parties in the real estate process.
                        </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            With our commitment and endless creativity, we’re confident that each photo we edit is not just a picture but a story, an experience, and an invitation. Let us help you make the ultimate impression with each of your real estate properties.                        </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            Sincerely
                        </Typography>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            Dứa
                        </Typography>
                    </Grid>
                </Grid>
                <Grid container spacing={3} px={6} py={4}>
                    <Grid size={{ xs: 12, sm: 8, md: 8 }}>
                        <Box
                            sx={{
                                position: "relative",
                                paddingTop: "56.25%", // 16:9 ratio
                                borderRadius: "8px",
                                overflow: "hidden",
                            }}
                        >
                            <Box
                                component="iframe"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                                title="YouTube video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                sx={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                }}
                            />
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                        <Typography sx={{ fontFamily: 'cursive' }}>
                            With the Dua Sama brand, we bring satisfaction and ensure the quality of photos for you.
                        </Typography>
                    </Grid>
                </Grid>

            </Container>
        </Box>
    );
};
