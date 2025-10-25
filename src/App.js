import React, { useState } from 'react';
import NavbarComponent from './NavbarComponent';
import ProductGrid from './ProductGrid';
import Cart from './Cart';
import { Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';


const productsData = [
  { id: 1, name: "Cake Box Large", price: 150, image: "https://unsplash.com/photos/white-disposable-cup-near-cakes-vXOpydUS3dE" },
  { id: 2, name: "Cupcake Box Small", price: 80, image: "https://source.unsplash.com/200x200/?cupcake,box" },
  { id: 3, name: "Pastry Box Medium", price: 120, image: "https://source.unsplash.com/200x200/?pastry,box" },
  { id: 4, name: "Special Flat Box", price: 100, image: "https://source.unsplash.com/200x200/?gift,box" },
];


function App() {
  const [cart, setCart] = useState([]);

  const addToCart = product => {
    const exist = cart.find(item => item.id === product.id);
    if (exist) {
      setCart(
        cart.map(item =>
          item.id === product.id ? { ...exist, qty: exist.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = product => {
    const exist = cart.find(item => item.id === product.id);
    if (exist.qty === 1) {
      setCart(cart.filter(item => item.id !== product.id));
    } else {
      setCart(
        cart.map(item =>
          item.id === product.id ? { ...exist, qty: exist.qty - 1 } : item
        )
      );
    }
  };

  return (
    <div>
      <NavbarComponent cartCount={cart.reduce((a, c) => a + c.qty, 0)} />
      <Container className="my-4">
        <ProductGrid products={productsData} addToCart={addToCart} />
        <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
      </Container>
    </div>
  );
}

export default App;
