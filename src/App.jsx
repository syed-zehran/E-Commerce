import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./Components/Header";
import { useState } from "react";
import Main from "./Components/Main";
import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";
import Footer from "./Components/Footer";
import Login from "./Components/Login";

function App() {
  const [selectedTab, setSelectedTab] = useState("Home");
  const [cart, setCart] = useState([]);
  const addToCart = (id, img, title, text) => {
    const CartObject = {
      Id: id,
      Image: img,
      Title: title,
      Text: text,
    };
    let presentVal = cart.find((item) => item.Id === id);
    if (presentVal === undefined) {
      setCart((prevVal) => [...prevVal, CartObject]);
      toast.success(`Added to Cart`)
    } else {
      toast.warning(`This Item is Already in the Cart`)
    }
    console.log(cart);
  };
  const RemoveCart = (Id) => {
    console.log(Id);
    const newCart = cart.filter((item) => item.Id !== Id);
    setCart(newCart);
    toast.error(`Removed From Cart`)
  };
  return (
    <>
      <Header
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        cartLength={cart.length}
      />
      {selectedTab === "Home" && <Main />}
      {selectedTab === "Home" && <ProductList addToCart={addToCart} />}
      {selectedTab === "Cart" && <Cart cart={cart} RemoveCart={RemoveCart} />}
      <ToastContainer position="top-right" autoClose={1500}/>
      {selectedTab === "Login" && <Login/>}
    </>
  );
}

export default App;
