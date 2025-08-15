import { Container, Typography, Box, Grid, Avatar, Rating } from "@mui/material";
import { Star as StarIcon, StarBorder as StarBorderIcon } from "@mui/icons-material";
export const CusFeedBack = () => {
    const FEEDBACK = [
        { key: 1, cus_name: 'Maximilian', ava: 'https://www.editorsvn.com/wp-content/uploads/2024/11/cho-thue-tho-chup-anh-o-da-nang-7-20240827023025-zj9no.jpg', comment: 'The team and I have been using Duasama services extensively over the past year and there is no one I would rather trust to showcase my clients homes in the best way possible. He is prompt, reliable and has turned into a friend! Highly highly recommend.', rate: 5 },
        { key: 2, cus_name: 'Sandy Nguyen', ava: 'https://www.editorsvn.com/wp-content/uploads/2024/11/thue-tho-chup-hinh-o-tphcm-3-1-20240827023239-1fb0h.jpg', comment: 'Duasma is doing very professional work, Cristal clear pictures and whatever he tells he delivers. I recommend him and I will call him for my future projects.', rate: 4 },
        { key: 3, cus_name: 'Milan Hoang', ava: 'https://www.editorsvn.com/wp-content/uploads/2024/11/can-tho-20240827023127-uqmml.jpg', comment: 'Prompt, professional and courteous service. Photos were amazing. Highly recommend!', rate: 4.5 },
    ]
    return (
        <Box
            sx={{
                position: 'relative',
                backgroundImage: `url('https://www.editorsvn.com/wp-content/uploads/2024/11/aaa.jpg')`,
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                py: 6,
                color: '#fff',
            }}
        >
            {/* Overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.75)',
                }}
            />

            {/* Nội dung */}
            <Container sx={{ position: 'relative', zIndex: 1 }}>
                <Typography variant="h4" textAlign='center'>Customer Feedback</Typography>
                <Typography textAlign='center' py={1}>We strive every day to bring our customers the best products and services.</Typography>
                <Box sx={{ py: 3, px: 3 }}>
                    <Grid container spacing={4} columns={{ xs: 1, sm: 2, md: 3 }} alignItems="stretch">
                        {
                            FEEDBACK.map((item) => (
                                <Grid size={1} key={item.key} sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                                        <Avatar
                                            alt={item.cus_name}
                                            src={item.ava}
                                            sx={{ width: 142, height: 142 }}
                                        />
                                        <img src="https://www.editorsvn.com/wp-content/uploads/2024/11/a6-1.svg" alt="icon-mess" width={30} height={30} />
                                        <Typography textAlign='center' fontSize={13}>{item.comment}</Typography>
                                    </Box>
                                    <Box sx={{ display: "flex", flexDirection: 'column', justifyContent: 'end', flex: 1, py: 2, alignItems: 'center', pt: 3 }}>
                                        <Typography fontWeight={600}>{item.cus_name.toUpperCase()}</Typography>
                                        <Typography fontSize={13} py={0.5}>Customer</Typography>
                                        <Rating
                                            name="half-rating-read"
                                            value={item.rate}
                                            precision={0.5}
                                            readOnly
                                            size="large"
                                            sx={{mt: 2}}
                                            icon={<StarIcon sx={{ color: '#ffc049', fontSize: 26 }} />}
                                            emptyIcon={<StarBorderIcon sx={{ color: '#ffc049', fontSize: 26 }} />}
                                        />
                                    </Box>
                                </Grid>
                            ))
                        }
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};
