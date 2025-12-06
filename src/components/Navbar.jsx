import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { gold } from "../assets/styles";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (state) => () => setOpen(state);

  const menuItems = [
    { label: "HOME", path: "/" },
    { label: "ABOUT", path: "/about" },
    { label: "PAST PROJECTS", path: "/projects" },
    { label: "CONTACT", path: "/contact" },
  ];

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "#fff",
        color: gold,
        boxShadow: "0px 0.5px 4px rgba(0,0,0,0.05)",
        borderBottom: "1px solid #e6e1d9",
        overflowX: "hidden",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: { xs: 2, md: 4 },
          flexWrap: "wrap",
          overflowX: "hidden",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontFamily: "serif",
            fontWeight: 700,
            letterSpacing: 2,
            color: "#A88742",
            textAlign: "left",
            flex: 1,
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <img
            src={logo}
            alt="ARCSTUDIOZ"
            style={{
              height: 50, // change as needed
              objectFit: "contain",
            }}
          />
        </Typography>
        {/* LEFT SECTION */}
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            gap: 2,
            minWidth: 0,
          }}
        >
          {menuItems.slice(0, 2).map((item, i) => (
            <React.Fragment key={i}>
              <Button
                component={Link}
                to={item.path}
                sx={{
                  color: gold,
                  fontWeight: 500,
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Button>
              {i < 1 && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ borderColor: gold }}
                />
              )}
            </React.Fragment>
          ))}
        </Box>

        {/* MIDDLE SECTION - LOGO */}

        {/* <Typography
  variant="h6"
  sx={{
    fontFamily: "serif",
    fontWeight: 700,
    letterSpacing: 2,
    color: "#A88742",
    textAlign: "center",
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img
    src={logo}
    alt="ARCSTUDIOZ"
    style={{
      height: 50,      // change as needed
      objectFit: "contain",
    }}
  />
</Typography> */}


        {/* RIGHT SECTION */}
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            gap: 2,
            minWidth: 0,
          }}
        >
          <Divider orientation="vertical" flexItem sx={{ borderColor: gold, ml:2 }} />
          {menuItems.slice(2).map((item, i) => (
            <React.Fragment key={i}>
              <Button
                component={Link}
                to={item.path}
                sx={{
                  color: gold,
                  fontWeight: 500,
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Button>
              {i < 1 && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ borderColor: gold }}
                />
              )}
            </React.Fragment>
          ))}

          <IconButton href="https://instagram.com" sx={{ color: gold }}>
            <InstagramIcon />
          </IconButton>
          <IconButton href="https://linkedin.com" sx={{ color: gold }}>
            <LinkedInIcon />
          </IconButton>
          <IconButton href="mailto:info@example.com" sx={{ color: gold }}>
            <EmailIcon />
          </IconButton>
        </Box>

        {/* MOBILE MENU BUTTON */}
        <IconButton
          sx={{ display: { xs: "flex", sm: "none" }, color: gold }}
          onClick={toggleDrawer(true)}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 220, p: 2 }}>
          <List>
            {menuItems.map((item, index) => (
              <ListItem
                button
                key={index}
                component={Link}
                to={item.path}
                onClick={toggleDrawer(false)}
              >
                <ListItemText
                  primary={item.label}
                  sx={{ color: gold, textAlign: "center" }}
                />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 1, borderColor: gold }} />
          <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
            <IconButton href="https://instagram.com" sx={{ color: gold }}>
              <InstagramIcon />
            </IconButton>
            <IconButton href="https://linkedin.com" sx={{ color: gold }}>
              <LinkedInIcon />
            </IconButton>
            <IconButton href="mailto:info@example.com" sx={{ color: gold }}>
              <EmailIcon />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
