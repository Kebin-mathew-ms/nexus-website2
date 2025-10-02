import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Typography from "@mui/material/Typography";
import DrawerMenu from "./DrawerMenu";
import { Button } from "@mui/material";


function Navbar() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Track scroll direction
  const handleScroll = () => {
    if (window.scrollY > lastScrollY) {
      // Scrolling down → hide navbar
      setShow(false);
    } else {
      // Scrolling up → show navbar
      setShow(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#F8F8F8",
          color: "#000",
          top: show ? 0 : "-120px", // hide/show effect
          transition: "top 0.5s ease-in-out",
          boxShadow: "0 2px 8px #F8F8F8",
        }}
      >
        <Toolbar>
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}
          >
            <img
              src="/logo193.png"
              alt="Logo"
              width="150"
              style={{ marginRight: 10 }}
            />
            
          </Typography>

          {/* Collaborate Button */}
         <Link to="/contact" style={{ textDecoration: 'none' }}>
  <Button className="collaborate-btn" sx={{ marginRight: 2 }}>
    <span className="text">Let’s Collaborate</span>
    <span className="arrow">↗</span>
  </Button>
</Link>

          {/* Drawer Menu */}
          <IconButton edge="end" color="inherit" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <DrawerMenu open={open} setOpen={setOpen} />

      {/* Spacer so content doesn’t hide behind fixed navbar */}
      <div style={{ height: "70px" }}></div>
    </>
  );
}

export default Navbar;