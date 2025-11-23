// src/TestFirebase.jsx
import React, { useEffect, useState } from 'react';
import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function TestFirebase() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const snapshot = await getDocs(collection(db, "products"));
      const arr = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(arr);
    }
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Firebase Test</h2>
      {products.length === 0 ? (
        <p>No products yet.</p>
      ) : (
        <ul>
          {products.map(p => (
            <li key={p.id}>{p.name} - {p.quantity} pcs</li>
          ))}
        </ul>
      )}
    </div>
  );
}
