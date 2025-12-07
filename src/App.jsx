import React, { useState } from "react";
import Navbar from './components/Navbar.jsx'
import { productdata } from "./data/productdata";

const App = () => {
  const [products, setProducts] = useState(productdata);

  return (
    <div>
      <Navbar onSearch={setProducts}
        onCategory={setProducts}
        onsort={setProducts} />

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 items-end ">
        {products.length > 0 ? (
          products.map((item) => (
            <div key={item.id} className="border p-4 rounded-md shadow-md">
              <img src={item.image} alt={item.title} className="h-40 w-full object-contain mb-3" />
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-gray-700 font-semibold ">Price:{item.price}\-</p>
              <p className="text-gray-700 font-semibold">Category: {item.category}</p>
              <p className='text-amber-900'>Rating : {item.rating.rate}</p>
              <div className="flex  justify-center"><button className='mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer'
                key={item.id} onClick={() => console.log(item.title)}>Add to Cart</button></div>

            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-3xl">High Demand product come back soon 😥</p>)}
      </div>
    </div>
  );
};

export default App;
