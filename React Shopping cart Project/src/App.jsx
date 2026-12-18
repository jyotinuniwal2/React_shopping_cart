import React from 'react';
import Navbar from './Components/Navbar';
import ProductList from './Pages/ProductList';
import Cart from './Pages/Cart';
import CheckOut from './Pages/Checkout';
import ProductDetail from './Pages/ProductDetail';
import Footer from "./Components/Footer";

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ToastContainer, toast ,Bounce} from 'react-toastify';


const App = () => {
  return (
    <>
      <Router>

        <ToastContainer
          position="top-center"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <div className='min-h-screen bg-gray-500 font-sans'>
          <Navbar></Navbar>
          <Routes>
            <Route path='/' element={<ProductList />}></Route>

            <Route path='/product/:id' element={<ProductDetail />}></Route>

            <Route path='/cart' element={<Cart />}></Route>

            <Route path='/checkout' element={<CheckOut />}></Route>

          </Routes>
          <Footer></Footer>

        </div>
      </Router>
    </>


  )
}

export default App
// npm install tailwindcss @tailwindcss/vite