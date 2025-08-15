import { AppBar, Toolbar, Box, Container, Typography, styled, Button, ButtonProps, IconButton, Drawer, List, ListItem, ListItemText, InputBase, Paper } from "@mui/material";
import { AnchorHTMLAttributes, useState } from "react";
import { Link, NavLink } from 'react-router-dom';
import { Facebook, Instagram, MailOutline, Menu as MenuIcon, Search, Twitter } from "@mui/icons-material";
export const Header = () => {
  const [open, setOpen] = useState(false);
  const LOGO_ALT = 'https://www.editorsvn.com/wp-content/uploads/2024/11/abstract-illustrative-stream-studio-logo-tach-20240523012957-2exup-1.png'
  const NAV_ITEMS = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT US', path: '/about' },
    { label: 'PRODUCTS', path: '/products' },
    { label: 'CONTACT', path: '/contact' }
  ]
  const OUTER_LINKS = [
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/1.png', link: 'https://www.fiverr.com/duasamaez' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/whatsapp.svg', path: '#' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/instagram.svg', path: 'https://www.instagram.com/duasamavn/' },
    { icon: 'https://www.editorsvn.com/wp-content/uploads/2024/11/facebook.svg', path: 'https://web.facebook.com/messages/t/100047106004969?_rdc=1&_rdr#' }
  ]
  const ButtonIcon = styled(Button)<ButtonProps & AnchorHTMLAttributes<HTMLAnchorElement>>({
    minWidth: 0,
    padding: 0,
    borderRadius: "50%",
  })
  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ backgroundColor: '#000', padding: '10px 0' }}>
      <Container>
        <Toolbar sx={{ display: 'flex', justifyContent: 'center', paddingLeft: 0, paddingRight: 0, alignItems: 'center', gap: '20px' }}>
          <IconButton
            sx={{ display: { xs: "block", md: "none" }, color: "#fff" }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Box component={NavLink} to="/" sx={{ display: 'flex', alignItems: 'center', mx: { xs: "auto", md: 0 } }}>
            <Box component="img" src={LOGO_ALT} alt="Dua Sama" sx={{ height: 55 }} />
          </Box>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: "20px" }}>
            {NAV_ITEMS.map(i => (
              <NavLink
                key={i.path}
                to={i.path}
                style={({ isActive }) => ({
                  textDecoration: 'none',
                  color: isActive ? 'rgb(255, 147, 57)' : '#FFF',
                })}
              >
                <Typography variant="h6" fontWeight={600} fontSize='16px'>{i.label}</Typography>
              </NavLink>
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
    </AppBar>
  )
}
