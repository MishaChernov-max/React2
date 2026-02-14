import { Component } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";
import ProductList from "./pages/ProductList";
import ProductPage from "./pages/ProductPage";

class App extends Component {
  render() {
    return (
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
    );
  }
}

export default App;
