import React from 'react';
import { useDispatch } from 'react-redux';
import { increment, decrement } from '../features/cart/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="border p-3 my-2 rounded">
      <h4>{item.name}</h4>
      <p>Price: ₹{item.price}</p>
      <div className="d-flex align-items-center">
        <button onClick={() => dispatch(decrement(item.id))} className="btn btn-danger btn-sm">-</button>
        <span className="mx-2">{item.quantity}</span>
        <button onClick={() => dispatch(increment(item.id))} className="btn btn-success btn-sm">+</button>
      </div>
      <p className="mt-2">Total: ₹{item.price * item.quantity}</p>
    </div>
  );
}

export default CartItem;
