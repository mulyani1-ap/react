import React, { useEffect, useState } from 'react'; 
import '../App.css'
import Menu from '../componen/menu'
import axios from 'axios';


export default function About() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Make GET request to fect data
        axios
          .get("http://localhost:8000/api/products")
          .then((response) => {
            setData(response.data["data"]);
            setLoading(false);
          })
          .catch((err) => {
             setError(error.message);
             setLoading(false);
          });
          }, []);

          if (loading) return <div>Loading...</div>
          if (error) return <div>Error: {error}</div>
             
        return (
            <> 
            <h2 className="menu-title">Today's xollecting</h2>
            <p className='mb-4'> Welcome to <strong> our Clothing store</strong>!
            </p>
            <Menu menuData={data}/>
            </>
        )    
    }