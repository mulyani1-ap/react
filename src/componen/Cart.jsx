import ReactDOM from "react-dom";
import { CartProvider, useCart } from "react-use-cart";

export default function Cart() {
  const {
    isEmpty,
    totalUniqueItems,
    items,
    updateItemQuantity,
    removeItem,
  } = useCart();

  if (isEmpty)
    return (
      <div className="fixed bottom-6 right-6 bg-blue-50 text-blue-500 shadow-lg rounded-2xl px-3 py-2 text-xs font-medium">
        🛒 Cart kosong~
      </div>
    );

  return (
    <>
      {/* Floating Cart */}
      <div className="fixed bottom-6 right-6 w-100 bg-white shadow-xl rounded-2xl border border-brown-200 p-3 z-50">
        {/* Judul Cart */}
        <h1 className="text-sm font-semibold text-blue-400 text-center mb-2">
          🛍 Order <span className="font-bold">({totalUniqueItems})</span>
        </h1>

        <ul className="space-y-2 max-h-48 overflow-y-auto">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between bg-pink-50 rounded-xl p-2"
            >
              {/* Item Title */}
              <div className="text-xs font-medium text-gray-600">
                {item.title}
              </div>

              {/* Tombol Aksi */}
              <div className="flex items-center gap-1">
                {/* − */}
                <button
                  className="px-2 py-1 text-xs font-bold text-blue-500 bg-white border border-blue-300 rounded-l-md hover:bg-pink-100"
                  onClick={() =>
                    updateItemQuantity(item.id, (item.quantity ?? 0) - 1)
                  }
                >
                  −
                </button>

                {/* Qty */}
                <span className="px-2 py-1 text-xs font-semibold text-gray-600 bg-white border-t border-b border-pink-300">
                  {item.quantity}
                </span>

                {/* + */}
                <button
                  className="px-2 py-1 text-xs font-bold text-pink-500 bg-white border border-pink-300 rounded-r-md hover:bg-pink-100"
                  onClick={() =>
                    updateItemQuantity(item.id, (item.quantity ?? 0) + 1)
                  }
                >
                  +
                </button>

                {/* × hapus */}
                <button
                  className="ml-1 text-xs text-white bg-pink-400 hover:bg-pink-500 rounded-full w-6 h-6 flex items-center justify-center"
                  onClick={() => removeItem(item.id)}
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}