import { AppBar, Toolbar, Box, Container, Typography, styled, Button, ButtonProps, IconButton, Drawer, List, ListItem, ListItemText, InputBase, Paper } from "@mui/material";
import { AnchorHTMLAttributes, useEffect, useRef, useState } from "react";
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, MailOutline, Menu as MenuIcon, Search, Twitter } from "@mui/icons-material";
export const Header = () => {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const handleScrollToFooter = (e: React.MouseEvent) => {
    e.preventDefault();
    const footer = document.getElementById("footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };
  useEffect(() => {
    const handleScroll = () => {
      const triggerPoint = 150;
      if (window.scrollY > triggerPoint && !sticky) {
        setSticky(true);
      } else if (window.scrollY <= triggerPoint && sticky) {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sticky]);
  const NAV_ITEMS = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT US', path: '/about' },
    { label: 'PRODUCTS', path: '/products' },
    { label: 'CONTACT', path: '/contact' }
  ]
  const OUTER_LINKS = [
    { icon: '/assets/images/header/header_img1.png', link: 'https://www.fiverr.com/duasamaez' },
    { icon: '/assets/images/header/header_img2.svg', path: '#' },
    { icon: '/assets/images/header/header_img3.svg', path: 'https://www.instagram.com/duasamavn/' },
    { icon: '/assets/images/header/header_img4.svg', path: 'https://web.facebook.com/messages/t/100047106004969?_rdc=1&_rdr#' }
  ]
  const ButtonIcon = styled(Button)<ButtonProps & AnchorHTMLAttributes<HTMLAnchorElement>>({
    minWidth: 0,
    padding: 0,
    borderRadius: "50%",
  })

  const AppBarCus = styled(AppBar)<{ stickyMode?: boolean }>(({ stickyMode }) => ({
    color: 'transparent',
    backgroundColor: '#000',
    position: stickyMode ? "sticky" : "relative",
    animation: stickyMode ? "slideDown 0.6s ease forwards" : "none",
    '@keyframes slideDown': {
      '0%': {
        transform: 'translateY(-80px)'
      },
      '100%': {
        transform: 'translateY(0)'
      }
    }
  }))
  return (
    <AppBarCus elevation={0} stickyMode={sticky}>
      <Container>
        <Toolbar sx={{ display: 'flex', justifyContent: 'center', paddingLeft: 0, paddingRight: 0, alignItems: 'center', gap: '20px' }}>
          <IconButton
            sx={{ display: { xs: "block", md: "none" }, color: "#fff" }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Box component={NavLink} to="/" sx={{ display: 'flex', alignItems: 'center', mx: { xs: "auto", md: 0 } }}>
            <Box component="img" src='/assets/images/home/logo_header.png' alt="Dua Sama" sx={{ height: 55 }} />
          </Box>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: "20px" }}>
            {NAV_ITEMS.map(i => (
              i.label === "CONTACT" ? (
                <Typography
                  key={i.path}
                  variant="h6"
                  fontWeight={600}
                  fontSize='16px'
                  sx={{ cursor: "pointer", color: "#FFF" }}
                  onClick={handleScrollToFooter}
                >
                  {i.label}
                </Typography>
              ) :
                (<NavLink
                  key={i.path}
                  to={i.path}
                  style={({ isActive }) => ({
                    textDecoration: 'none',
                    color: isActive ? 'rgb(255, 147, 57)' : '#FFF',
                  })}
                >
                  <Typography variant="h6" fontWeight={600} fontSize='16px'>{i.label}</Typography>
                </NavLink>)
            ))}
          </Box>
          <Box alignItems='center' sx={{ display: { xs: 'none', sm: 'none', md: 'block' } }}>
            {OUTER_LINKS.map((item) => (
              <ButtonIcon
                component="a"
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={item.icon} alt="icon" style={{ width: 70, height: 70 }} />
              </ButtonIcon>
            ))}
          </Box>
        </Toolbar>
      </Container>
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box>
          <Paper
            component="form"
            sx={{ display: 'flex', alignItems: 'center', border: '1px solid #333', m: 2 }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Search"
              inputProps={{ 'aria-label': 'search' }}
            />
            <IconButton aria-label="search">
              <Search />
            </IconButton>
          </Paper>
          <List sx={{ width: 250, p: 0 }}>
            {NAV_ITEMS.map((item, index) => (
              <ListItem
                key={item.path}
                component={NavLink}
                to={item.path}
                onClick={() => setOpen(false)}
                sx={{
                  borderTop: index === 0 ? "1px solid rgba(51, 51, 51, 0.2)" : "none",
                  borderBottom: "1px solid rgba(51, 51, 51, 0.2)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#333',
                  "&:hover": {
                    backgroundColor: "#f5f5f5",
                    color: "rgb(255, 147, 57)",
                  },
                  py: 2

                }}
              >
                {item.label}
              </ListItem>
            ))}
            <Box py={2}>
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
          </List>
        </Box>
      </Drawer>
    </AppBarCus>
  )
}
