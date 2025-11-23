// src/Sales.jsx
import React, { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  Timestamp,
} from "firebase/firestore";
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  TextField,
  Badge,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { AddShoppingCart, Delete } from "@mui/icons-material";

export default function Sales() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [quantityInput, setQuantityInput] = useState({});
  const user = auth.currentUser;

  const productsRef = collection(db, "products");
  const salesRef = collection(db, "sales");

  // Fetch products
  const fetchProducts = async () => {
    const snapshot = await getDocs(productsRef);
    const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setProducts(list);
    // Initialize quantity inputs
    const q = {};
    list.forEach((p) => (q[p.id] = 1));
    setQuantityInput(q);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add product to cart
  const handleAddToCart = (product) => {
    const qty = Number(quantityInput[product.id]) || 1;
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: qty }]);
    }
    setQuantityInput({ ...quantityInput, [product.id]: 1 });
  };

  // Remove from cart
  const handleRemoveFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Checkout and save sales
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      for (let item of cart) {
        await addDoc(salesRef, {
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          price: item.price,
          amount: item.price * item.quantity,
          salesperson: user.email,
          createdAt: Timestamp.now(),
        });
      }
      alert("Sale recorded successfully!");
      setCart([]);
    } catch (err) {
      console.error(err);
      alert("Error recording sale.");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Sales Dashboard
      </Typography>

      {/* Product Cards */}
      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography>Price: ${product.price}</Typography>
                <Typography>Available: {product.quantity}</Typography>
              </CardContent>
              <CardActions>
                <TextField
                  type="number"
                  size="small"
                  value={quantityInput[product.id]}
                  onChange={(e) =>
                    setQuantityInput({
                      ...quantityInput,
                      [product.id]: e.target.value,
                    })
                  }
                  style={{ width: 60, marginRight: 8 }}
                />
                <Button
                  size="small"
                  color="primary"
                  variant="contained"
                  startIcon={<AddShoppingCart />}
                  onClick={() => handleAddToCart(product)}
                  disabled={product.quantity === 0}
                >
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Cart */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5">
          Cart <Badge badgeContent={cart.length} color="secondary" />
        </Typography>
        {cart.length > 0 ? (
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Remove</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cart.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>${item.price}</TableCell>
                    <TableCell>${item.price * item.quantity}</TableCell>
                    <TableCell>
                      <IconButton
                        color="secondary"
                        onClick={() => handleRemoveFromCart(item.id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell colSpan={3}>
                    <strong>Total</strong>
                  </TableCell>
                  <TableCell colSpan={2}>
                    <strong>
                      ${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
                    </strong>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography sx={{ mt: 2 }}>Cart is empty</Typography>
        )}
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          onClick={handleCheckout}
          disabled={cart.length === 0}
        >
          Checkout
        </Button>
      </Box>
    </Box>
  );
}
