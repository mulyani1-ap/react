import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faCartPlus } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "react-use-cart";

export default function MenuCard({ menuData }) {
  const [count, setCount] = useState(1);

  const price = menuData.price.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const { addItem, inCart } = useCart();
  const alreadyAdded = inCart(menuData.id);

  return (
    <div className="relative w-72 bg-white shadow-md rounded-2xl duration-500 hover:scale-105 hover:shadow-xl flex flex-col">
      {/* ❤ Favorite */}
      <button className="absolute end-4 top-4 z-10 rounded-full bg-white p-2 text-gray-900 shadow hover:text-pink-500 transition">
        <FontAwesomeIcon icon={faHeart} />
      </button>

      {/* Gambar */}
      <img
        src={menuData.image}
        alt={menuData.title}
        className="h-60 w-full object-cover rounded-t-2xl"
      />

      {/* Isi card */}
      <div className="flex flex-col flex-grow p-4">
        <p className="text-lg font-bold text-gray-900">{menuData.title}</p>
        <p className="text-gray-500 text-sm mt-2 flex-grow">
          {menuData.description}
        </p>
        <p
          className={`text-gray-900 font-bold text-base mt-2 ${
            menuData.soldOut ? "text-red-500" : ""
          }`}
        >
          {menuData.soldOut ? "SOLD OUT" : price}
        </p>
      </div>

      {/* Tombol keranjang di bawah */}
      <button
        className="w-full rounded-b-2xl bg-pink-300 text-white p-3 text-sm font-semibold transition hover:bg-pink-400"
        onClick={() => addItem(menuData)}
        disabled={menuData.soldOut}
      >
        <FontAwesomeIcon icon={faCartPlus} />{" "}
        {alreadyAdded ? "Tambah Lagi" : "Tambah ke Keranjang"}
      </button>
    </div>
  );
}