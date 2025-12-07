import React from "react";
import { useState } from "react"
import { productdata } from "../data/productdata";

const Navbar = ({ onSearch, onCategory, onsort }) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("")


    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);

        const filtered = productdata.filter((item) =>
            item.title.toLowerCase().includes(value.toLowerCase()) &&
            (category ? item.category.toLowerCase() === category.toLowerCase() : true)
        );

        onSearch(filtered);
    };

    const handleCategory = (e) => {
        const v = e.target.value;
        setCategory(v);

        const filtered = productdata.filter((item) =>
            (search ? item.title.toLowerCase().includes(search.toLowerCase()) : true) &&
            (v ? item.category.toLowerCase() === v.toLowerCase() : true)
        );

        onCategory(filtered);
    };

    const handleSort = (type) => {
        let sorted = [...productdata]

        if (type === "priceHigh") {
            sorted.sort((a, b) => b.price - a.price)   //High to LOw
        }

        if (type === "priceLow") {
            sorted.sort((a, b) => a.price - b.price) //LOw to High
        }

        if (type === "ratingHigh") {
            sorted.sort((a, b) => b.rating.rate - a.rating.rate) //High to LOw
        }

        if (type === "ratingLow") {
            sorted.sort((a, b) => a.rating.rate - b.rating.rate) //Low to High
        }
        onsort(sorted)
    }
    return (
        <nav className="px-6 md:px-10 py-4 bg-linear-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white shadow-lg">

            {/* top row */}
            <div className="flex justify-between items-center">

                {/* Logo */}
                <div className="flex items-center justify-center gap-3">
                    <img src="/icons8-online-store-96.png" alt="store" className="w-10 h-10" />
                    <h1 className="text-3xl font-bold">BR <span className="text-black">Store</span></h1>
                </div>

                {/* MOBILE TOGGLER */}
                <button className="md:hidden text-3xl" onClick={() => setOpen(!open)}>
                    ☰
                </button>

                {/* SEARCH (desktop) */}
                <div className="hidden md:flex w-full h-full max-w-lg mx-5">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="flex-1 px-3 py-2 border border-gray-300 border-r-0 rounded-l-md text-black"
                        value={search}
                        onChange={handleSearch}
                    />

                    <div className="filterCategory">
                        <select name="category" id="" className="bg-amber-50 text-black border rounded-2xl px-3 py-2 " onChange={handleCategory}>
                            <option value="">Select option...</option>
                            <option value="men's clothing">Men's clothing</option>
                            <option value="women's clothing">Women's clothing</option>
                            <option value="jewelery">Jewelery</option>
                            <option value="electronics">Electronics</option>
                        </select>
                    </div>
                    <div>
                        <select className="text-black ms-2 px-3 py-2 bg-amber-50  rounded-2xl" onChange={(e) => handleSort(e.target.value)}>
                            <option value="">Sort....</option>
                            <option value="priceHigh">💵 High to Low</option>
                            <option value="priceLow">💵 Low to High</option>
                            <option value="ratingHigh">⭐ Hight to Low</option>
                            <option value="ratingLow">⭐ Low to High</option>
                        </select>
                    </div>
                </div>
            </div>
            {/* MENU */}
            <div className={`${open ? "block" : "hidden"} md:block mt-4`}>
                <ul className="flex flex-col md:flex-row gap-6 text-lg">
                    <li className="hover:text-fuchsia-200 cursor-pointer"><a href="#">Home</a></li>
                    <li className="hover:text-fuchsia-200 cursor-pointer"><a href="#">Products</a></li>
                    <li className="hover:text-fuchsia-200 cursor-pointer"><a href="#">Contact</a></li>
                </ul>
            </div>

            {/* SEARCH (mobile) */}
            {open && (
                <div className="md:hidden mt-3">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-black"
                        value={search}
                        onChange={handleSearch}
                    />
                </div>

            )}

        </nav>
    );
};

export default Navbar;
