import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

function DrawerMenu({ open, setOpen }) {
  const menuItems = [
    { text: "Home", path: "/" },
    { text: "Services", path: "/services" },
    { text: "Contact Us", path: "/contact" },
    { text: "About Us", path: "/about" },
  ];

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={() => setOpen(false)}
      sx={{
        '& .MuiDrawer-paper': {
          backgroundColor: '#128C9E',
          color: '#ffffff', // Set a default white color for the drawer's paper
        },
      }}
    >
      <List 
        sx={{ 
          width: 250,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            component={Link}
            to={item.path}
            onClick={() => setOpen(false)}
            sx={{
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <ListItemText 
              primary={item.text} 
              sx={{ color: '#ffffff' }} // Explicitly set the text color to white
            />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

export default DrawerMenu;