import React from 'react';
import { useSelector } from 'react-redux';
import CartItem from './components/CartItem';
import CartSummary from './components/CartSummary';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const cartItems = useSelector(state => state.cart.cartItems);

  return (
    <div className="container mt-4">
      <h2>Redux Cart</h2>
      <CartSummary />
      {cartItems.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}

export default App;
