import React, { Component } from "react";
import "./mainLayout.css";
import Menu from "../menu/Menu";
import ListCart from "../listCart/ListCart";
import Artical from "../article/Artical";

export default class MainLayout extends Component {
  render() {
    return (
      <div className="main-layout">
        <Menu />
        <ListCart />
        <Artical />
      </div>
    );
  }
}
