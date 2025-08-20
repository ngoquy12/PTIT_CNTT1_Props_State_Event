import React, { Component } from "react";
import Header from "./header/Header";
import Navigation from "./navigation/Navigation";
import MainLayout from "./mainLayout/MainLayout";

export default class UserLayout extends Component {
  render() {
    return (
      <div>
        <Header />
        <Navigation />
        <MainLayout />
      </div>
    );
  }
}
