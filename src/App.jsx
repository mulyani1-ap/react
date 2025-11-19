import { useState } from 'react'
  import Router from './componen/Router';
  import NavBar from './componen/NavBar';
  import Cart from './componen/Cart';
  import { CartProvider, useCart } from "react-use-cart";

   export default function App() {
     return (
        <CartProvider>
             <NavBar/>
             <Cart></Cart>
            
            <main className='w-full'>
                 <Router />
             </main>
          
       </CartProvider>
    );
  }
