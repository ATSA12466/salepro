// src/Inventory.jsx
import React, { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import { Edit, Delete, AddShoppingCart } from "@mui/icons-material";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({ name: "", price: "", quantity: "" });
  const [userRole, setUserRole] = useState("sales"); // default for emulator

  const productsRef = collection(db, "products");

  // Fetch products from Firestore
  const fetchProducts = async () => {
    const snapshot = await getDocs(productsRef);
    let list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    // If inventory is empty, add default building products
    if (list.length === 0 && userRole === "admin") {
      const defaultProducts = [
        { name: "Cement Bag", price: 12, quantity: 100 },
        { name: "Bricks (100pcs)", price: 50, quantity: 500 },
        { name: "Steel Rod (10ft)", price: 25, quantity: 200 },
        { name: "Sand (1 ton)", price: 40, quantity: 50 },
        { name: "Gravel (1 ton)", price: 45, quantity: 50 },
        { name: "Paint (5L)", price: 30, quantity: 80 },
        { name: "Tiles (1 box)", price: 35, quantity: 60 },
      ];
      for (let p of defaultProducts) {
        await addDoc(productsRef, p);
      }
      list = defaultProducts.map((p, idx) => ({ ...p, id: idx }));
    }

    setProducts(list);
  };

  useEffect(() => {
    if (auth.currentUser) {
      setUserRole(auth.currentUser.role || "sales");
    }
    fetchProducts();
  }, []);

  // Admin: Save product
  const handleSave = async () => {
    if (currentProduct.id) {
      const docRef = doc(db, "products", currentProduct.id);
      await updateDoc(docRef, {
        name: currentProduct.name,
        price: Number(currentProduct.price),
        quantity: Number(currentProduct.quantity),
      });
    } else {
      await addDoc(productsRef, {
        name: currentProduct.name,
        price: Number(currentProduct.price),
        quantity: Number(currentProduct.quantity),
      });
    }
    setOpenDialog(false);
    setCurrentProduct({ name: "", price: "", quantity: "" });
    fetchProducts();
  };

  // Admin: Delete product
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteDoc(doc(db, "products", id));
      fetchProducts();
    }
  };

  // Salesperson: Add to cart
  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // Open add/edit dialog
  const handleOpenDialog = (product = { name: "", price: "", quantity: "" }) => {
    setCurrentProduct(product);
    setOpenDialog(true);
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>Inventory Management</Typography>

      {userRole === "admin" && (
        <Button variant="contained" color="primary" onClick={() => handleOpenDialog()} sx={{ mb: 2 }}>
          Add Product
        </Button>
      )}

      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography>Price: ${product.price}</Typography>
                <Typography>Quantity: {product.quantity}</Typography>
              </CardContent>
              <CardActions>
                {userRole === "admin" && (
                  <>
                    <IconButton color="primary" onClick={() => handleOpenDialog(product)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="secondary" onClick={() => handleDelete(product.id)}>
                      <Delete />
                    </IconButton>
                  </>
                )}
                {userRole === "sales" && (
                  <Button size="small" color="primary" onClick={() => handleAddToCart(product)} startIcon={<AddShoppingCart />}>
                    Add to Cart
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit Product Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>{currentProduct.id ? "Edit Product" : "Add Product"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            fullWidth
            margin="dense"
            value={currentProduct.name}
            onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
          />
          <TextField
            label="Price"
            type="number"
            fullWidth
            margin="dense"
            value={currentProduct.price}
            onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}
          />
          <TextField
            label="Quantity"
            type="number"
            fullWidth
            margin="dense"
            value={currentProduct.quantity}
            onChange={(e) => setCurrentProduct({ ...currentProduct, quantity: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          {userRole === "admin" && (
            <Button onClick={handleSave} variant="contained" color="primary">Save</Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Cart Display */}
      {userRole === "sales" && cart.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h5">Cart</Typography>
          {cart.map((item, idx) => (
            <Typography key={idx}>{item.name} - ${item.price}</Typography>
          ))}
        </Box>
      )}
    </Box>
  );
}
