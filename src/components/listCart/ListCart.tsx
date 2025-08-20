import React, { Component } from "react";
import "./listCart.css";
import CartItem from "../cartItem/CartItem";

export default class ListCart extends Component {
  render() {
    return (
      <main className="list-cart">
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
      </main>
    );
  }
}
