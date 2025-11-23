// src/AdminReports.jsx
import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { Bar } from "react-chartjs-2";
import ExcelJS from "exceljs";
import { jsPDF } from "jspdf";

export default function AdminReports() {
  const [sales, setSales] = useState([]);
  const [chartData, setChartData] = useState({});
  const [filter, setFilter] = useState("");

  const salesRef = collection(db, "sales");

  // Fetch all sales
  const fetchSales = async () => {
    const q = query(salesRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    setSales(list);

    // Chart: sales by product
    const productTotals = {};
    list.forEach(s => {
      if (!productTotals[s.productName]) productTotals[s.productName] = 0;
      productTotals[s.productName] += s.amount;
    });

    setChartData({
      labels: Object.keys(productTotals),
      datasets: [
        {
          label: "Sales Amount ($)",
          data: Object.values(productTotals),
          backgroundColor: "rgba(75, 192, 192, 0.6)",
        },
      ],
    });
  };

  useEffect(() => {
    fetchSales();
  }, []);

  // Export to Excel
  const exportExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Sales Report");

    sheet.columns = [
      { header: "Product", key: "productName", width: 30 },
      { header: "Salesperson", key: "salesperson", width: 25 },
      { header: "Quantity", key: "quantity", width: 10 },
      { header: "Price", key: "price", width: 12 },
      { header: "Amount", key: "amount", width: 15 },
      { header: "Date", key: "createdAt", width: 25 },
    ];

    sales.forEach(s => {
      sheet.addRow({
        ...s,
        createdAt: s.createdAt?.toDate
          ? s.createdAt.toDate().toLocaleString()
          : "",
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "SalesReport.xlsx";
    a.click();
  };

  // Export to PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Sales Report", 14, 20);
    doc.setFontSize(12);

    let y = 30;
    sales.forEach(s => {
      doc.text(
        `${s.productName} | ${s.salesperson} | Qty: ${s.quantity} | $${s.amount.toFixed(
          2
        )} | ${s.createdAt?.toDate ? s.createdAt.toDate().toLocaleString() : ""}`,
        14,
        y
      );
      y += 8;
    });

    doc.save("SalesReport.pdf");
  };

  // Filtered sales
  const filteredSales = sales.filter(
    s =>
      s.productName.toLowerCase().includes(filter.toLowerCase()) ||
      s.salesperson.toLowerCase().includes(filter.toLowerCase())
  );

  // Compute salesperson performance
  const performance = {};
  sales.forEach(s => {
    if (!performance[s.salesperson]) performance[s.salesperson] = 0;
    performance[s.salesperson] += s.amount;
  });

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Admin Sales Dashboard
      </Typography>

      <Grid container spacing={2} style={{ marginBottom: 20 }}>
        {Object.entries(performance).map(([person, total]) => (
          <Grid item xs={12} sm={4} md={3} key={person}>
            <Card elevation={3}>
              <CardContent>
                <Typography variant="h6">{person}</Typography>
                <Typography variant="body1">
                  Total Sales: ${total.toFixed(2)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <TextField
        label="Search by Product or Salesperson"
        variant="outlined"
        fullWidth
        style={{ marginBottom: 20 }}
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />

      <div style={{ width: "100%", marginBottom: 30 }}>
        <Bar data={chartData} />
      </div>

      <Button
        variant="contained"
        color="primary"
        onClick={exportExcel}
        style={{ marginRight: 10 }}
      >
        Export to Excel
      </Button>
      <Button variant="contained" color="secondary" onClick={exportPDF}>
        Export to PDF
      </Button>

      <Typography variant="h5" style={{ marginTop: 30, marginBottom: 10 }}>
        All Sales
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Salesperson</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Price ($)</TableCell>
              <TableCell>Amount ($)</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSales.map(s => (
              <TableRow key={s.id}>
                <TableCell>{s.productName}</TableCell>
                <TableCell>{s.salesperson}</TableCell>
                <TableCell>{s.quantity}</TableCell>
                <TableCell>{s.price.toFixed(2)}</TableCell>
                <TableCell>{s.amount.toFixed(2)}</TableCell>
                <TableCell>
                  {s.createdAt?.toDate ? s.createdAt.toDate().toLocaleString() : ""}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
