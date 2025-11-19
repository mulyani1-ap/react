import React, { useEffect, useState } from 'react';
import axios from "axios";


export default function FilterApi({menuItems, filterItems, setItems}) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

     useEffect(() => {
         // Make GET request to fetch data
         axios
             .get("http://localhost:8000/api/products")
             .then((response) => {
                 setData(response.data['data']);
                 setLoading(false);
             })
             .catch((err) => {
                 setError(err.message);
                 setLoading(false);
             });
     }, []);

      return (
         <div className=" justify-items-center">
             {
                 menuItems.map(val => (
                     <button className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 
font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border
gray-700" 
                        onClick={()=> filterItems(val)}>
                         {val}
                     </button>
                 ))
             }
             <button className="text-white bg-amber-900 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font
medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray
700"
                 onClick={()=> setItems(data)}>
                All        
            </button>
     </div>  
    )
}