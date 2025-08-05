import React from 'react';
import { useSelector } from 'react-redux';

function CartSummary() {
  const { totalQuantity, totalAmount } = useSelector(state => state.cart);

  return (
    <div className="bg-light p-3 my-3 rounded">
      <h5>Total Quantity: {totalQuantity}</h5>
      <h5>Total Amount: ₹{totalAmount}</h5>
    </div>
  );
}

export default CartSummary;
