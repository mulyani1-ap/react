// src/components/Checkout.jsx
import React from 'react';
import { useCart } from 'react-use-cart';

export default function Checkout() {
  const { items, cartTotal } = useCart();

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Lanjutkan Pembayaran
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Ringkasan Pesanan */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Ringkasan Pesanan</h2>
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                <span className="font-medium text-gray-700">
                  {item.title} (x{item.quantity})
                </span>
                <span className="font-semibold text-gray-900">
                  {(item.price * item.quantity).toLocaleString("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex justify-between font-bold text-lg">
              <span>Total Akhir:</span>
              <span>
                {cartTotal.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Formulir Checkout */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Informasi Pengiriman</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
              <input type="text" id="name" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">Alamat</label>
              <textarea id="address" rows="3" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Nomor Telepon</label>
              <input type="tel" id="phone" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <button type="submit" className="w-full bg-pink-500 text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition">
              Selesaikan Pembayaran
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}