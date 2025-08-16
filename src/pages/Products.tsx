import { Box, Container, Typography, Card, CardMedia, ImageList, ImageListItem, styled, Button, Grid } from "@mui/material"
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ArrowForwardIos, ArrowBackIos } from "@mui/icons-material";
export const Products = () => {
    const SlickArrow = ({ onClick, icon, position }: any) => (
        <Box
            onClick={onClick}
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                cursor: "pointer",
                color: "#fff",
                fontSize: 40,
                transition: "color 0.5s ease",
                "&:hover": {
                    color: "#446084",
                },
                ...(position === "left" ? { left: 10 } : { right: 10 }), // khoảng cách trái/phải
            }}
        >
            {icon}
        </Box>
    );
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <SlickArrow icon={<ArrowForwardIos />} position="right" />,
        prevArrow: <SlickArrow icon={<ArrowBackIos />} position="left" />,
    };
    const TOPICS = [
        {
            topic: "Photo editing HDR/Flash",
            description: "Enhance the appeal of your photos with professional HDR/Flash editing! Contact us now for more details.”Our HDR/Flash photo editing service will help increase the brightness, contrast, and detail of your photos, creating sharper and more vibrant images. We use advanced technology to ensure that every detail in your photos is optimized professionally. Contact us today for consultation and detailed pricing for your project!",
            images: ['/assets/images/service/service_img3.jpg', '/assets/images/service/service_img4.jpg', '/assets/images/service/service_img5.jpg', '/assets/images/service/service_img6.jpg'],
            slide: ['/assets/images/service/service_img1.jpg', '/assets/images/service/service_img2.jpg'],
            video: ''
        },
        {
            topic: "Day to Dusk/Day to Night",
            description: "The Day to Dusk/Day to Night service transforms the property space, creating a unique atmosphere and highlighting the distinctive features of the house in all lighting conditions. Captivating imagery grabs the attention of potential customers and enhances the property’s market value",
            images: ['/assets/images/service/service1_img5.jpg', '/assets/images/service/service1_img6.jpg', '/assets/images/service/service1_img7.jpg', '/assets/images/service/service1_img8.jpg'],
            slide: ['/assets/images/service/service1_img1.jpg', '/assets/images/service/service1_img2.jpg', '/assets/images/service/service1_img3.jpg', '/assets/images/service/service1_img4.jpg'],
            video: ''
        },
        {
            topic: "Clean the roomt",
            description: "This is a simple request to clean and organize the living or working space",
            images: ['/assets/images/service/service2_img1.jpg', '/assets/images/service/service2_img2.jpg', '/assets/images/service/service2_img3.jpg', '/assets/images/service/service2_img4.jpg'],
            slide: ['/assets/images/service/service2_img1.jpg', '/assets/images/service/service2_img2.jpg', '/assets/images/service/service2_img3.jpg', '/assets/images/service/service2_img4.jpg'],
            video: ''
        },
        {
            topic: "Virtual staging",
            description: "“Virtual staging” is a service in the real estate industry where experts use technology to create digital images of a home staged with furniture and decor. This helps clients visualize the potential of the space and imagine themselves living in the home without the need for physical staging.",
            images: ['/assets/images/service/service3_img1.jpg', '/assets/images/service/service3_img2.jpg', '/assets/images/service/service3_img3.jpg', '/assets/images/service/service3_img4.jpg'],
            slide: ['/assets/images/service/service3_img1.jpg', '/assets/images/service/service3_img2.jpg', '/assets/images/service/service3_img3.jpg', '/assets/images/service/service3_img4.jpg'],
            video: ''

        },
        {
            topic: "Editing real estate videos",
            description: "Our real estate video editing service ensures high-quality videos that captivate attention and enhance market value for your property. Harness the power of moving images to attract customers and turn every viewing into a special experience",
            slide: [],
            images: ['/assets/images/service/service4_img1.jpg', '/assets/images/service/service4_img2.jpg'],
            video: '/assets/images/service/service4_video1.mp4'
        }
    ]



    return (
        <Container sx={{ py: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, fontFamily: "'Bungee', sans-serif", py: 1 }}>SERVICES</Typography>
                <Typography sx={{ fontWeight: 600 }} pb={3}>We provide premium services such as…</Typography>
                {TOPICS.map((t, i) => (
                    <Box key={i} mb={4} textAlign='center'>
                        <Grid container spacing={3} alignItems="center">
                            {i % 2 === 0 ? (
                                <>
                                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                        <Typography variant="h6" fontWeight={600} sx={{ textDecoration: 'underline' }}>{t.topic}</Typography>
                                        <Typography>{t.description}</Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6, md: 6 }} sx={{ maxWidth: {xs: 400, sm: 500, md: 700} }}>
                                        {
                                            i === TOPICS.length - 1 && t.video ? (
                                                <Box>
                                                    <video
                                                        src={t.video}
                                                        autoPlay
                                                        loop
                                                        muted
                                                        playsInline
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                </Box>
                                            ) : (
                                                <Slider {...settings}>
                                                    {t.slide.map((s, j) => (
                                                        <Box key={j} >
                                                            <img
                                                                src={s}
                                                                alt={`slide-${j}`}
                                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                            />
                                                        </Box>
                                                    ))}
                                                </Slider>
                                            )
                                        }

                                    </Grid>
                                </>
                            ) : (
                                <>
                                    <Grid size={{ xs: 12, sm: 6, md: 6 }} sx={{ maxWidth: {xs: 400, sm: 500, md: 700} }}>
                                        {
                                            i === TOPICS.length - 1 && t.video ? (
                                                <Box> {/* 16:9 ratio */}
                                                    <video
                                                        src={t.video}
                                                        autoPlay
                                                        loop
                                                        muted
                                                        playsInline
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                </Box>
                                            ) : (
                                                <Slider {...settings}>
                                                    {t.slide.map((s, j) => (
                                                        <Box key={j} >
                                                            <img
                                                                src={s}
                                                                alt={`slide-${j}`}
                                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                            />
                                                        </Box>
                                                    ))}
                                                </Slider>
                                            )
                                        }
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                        <Typography variant="h6" fontWeight={600} sx={{ textDecoration: 'underline' }}>{t.topic}</Typography>
                                        <Typography>{t.description}</Typography>
                                    </Grid>
                                </>
                            )}
                            {t.images.map((img, j) => (
                                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                    <ImageListItem key={j}>
                                        <img src={img} alt={`img-${j}`} loading="lazy" style={{ objectFit: 'cover' }} />
                                    </ImageListItem>
                                </Grid>
                            ))}
                        </Grid>

                        {/* <ImageList cols={4} rowHeight={100} gap={8} sx={{ mt: 2 }}>
                            {t.images.map((img, j) => (
                                <ImageListItem key={j}>
                                    <img src={img} alt={`img-${j}`} loading="lazy" />
                                </ImageListItem>
                            ))}
                        </ImageList> */}
                    </Box>
                ))}
            </Box>
            <style>
                {`
          .slick-prev, .slick-next {
            display: none !important;
          }
        `}
            </style>
        </Container>
    )
}