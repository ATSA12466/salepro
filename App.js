// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { auth, db } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import {
  Box, AppBar, Toolbar, Typography, IconButton,
  Drawer, List, ListItem, ListItemIcon, ListItemText, CssBaseline
} from "@mui/material";
import { Menu, Inventory2, ShoppingCart, BarChart } from "@mui/icons-material";

import Inventory from "./Inventory";
import Sales from "./Sales";
import Reports from "./Reports";
import Login from "./Login";

const drawerWidth = 240;

/* ---------------- FIXED PRIVATEROUTE ---------------- */
function PrivateRoute({ user, role, allowedRoles, children }) {
  // 1. Not logged in → login page
  if (!user) return <Navigate to="/login" />;

  // 2. Role still loading → avoid redirect loop
  if (role === null) {
    return <Typography sx={{ p: 2 }}>Loading permissions...</Typography>;
  }

  // 3. Wrong role → back to login
  if (!allowedRoles.includes(role)) return <Navigate to="/login" />;

  // 4. All good → render component
  return children;
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  /* -------- FIXED AUTH + ROLE LOADING LOGIC -------- */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        } else {
          setRole(null); // user exists but role missing
        }

        setUser(currentUser);
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading)
    return <Typography variant="h6" sx={{ p: 2 }}>Loading...</Typography>;

  /* ---------------- DRAWER SIDEBAR ---------------- */
  const drawer = (
    <div>
      <Toolbar />
      <List>
        {/* Everyone who is logged in sees Inventory */}
        {role && (
          <ListItem button component={Link} to="/">
            <ListItemIcon><Inventory2 /></ListItemIcon>
            <ListItemText primary="Inventory" />
          </ListItem>
        )}

        {/* Only admin & sales */}
        {(role === "admin" || role === "sales") && (
          <>
            <ListItem button component={Link} to="/sales">
              <ListItemIcon><ShoppingCart /></ListItemIcon>
              <ListItemText primary="Sales" />
            </ListItem>

            <ListItem button component={Link} to="/reports">
              <ListItemIcon><BarChart /></ListItemIcon>
              <ListItemText primary="Reports" />
            </ListItem>
          </>
        )}
      </List>
    </div>
  );

  return (
    <Router>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />

        {/* TOP BAR */}
        <AppBar position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` }
          }}>
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              sx={{ mr: 2, display: { sm: "none" } }}
              onClick={handleDrawerToggle}
            >
              <Menu />
            </IconButton>
            <Typography variant="h6" noWrap>SalesPro Dashboard</Typography>
          </Toolbar>
        </AppBar>

        {/* DRAWER */}
        <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{ display: { xs: "block", sm: "none" }, "& .MuiDrawer-paper": { width: drawerWidth } }}
          >
            {drawer}
          </Drawer>

          <Drawer
            variant="permanent"
            sx={{ display: { xs: "none", sm: "block" }, "& .MuiDrawer-paper": { width: drawerWidth } }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        {/* MAIN CONTENT */}
        <Box component="main" sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          marginTop: "64px"
        }}>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/"
              element={
                <PrivateRoute user={user} role={role} allowedRoles={["admin", "sales"]}>
                  <Inventory />
                </PrivateRoute>
              }
            />

            <Route
              path="/sales"
              element={
                <PrivateRoute user={user} role={role} allowedRoles={["admin", "sales"]}>
                  <Sales />
                </PrivateRoute>
              }
            />

            <Route
              path="/reports"
              element={
                <PrivateRoute user={user} role={role} allowedRoles={["admin", "sales"]}>
                  <Reports />
                </PrivateRoute>
              }
            />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}
