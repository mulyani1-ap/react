import { useState } from "react";
import "../App.css";
import Menu from "../componen/Menu";
import dataMenu from "../data/Menu";
import Select from "react-select";

function Home() {
  const [product, setProducts] = useState(dataMenu);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = Array.from(new Set(product.map((res) => res.category)));

  const categoryOptions = categories.map((category) => ({
    value: category,
    label: category,
  }));

  const filterProducts = selectedCategory
    ? product.filter((product) => product.category === selectedCategory.value)
    : product;

  return (
    <div
      className="px-6 py-8 min-h-screen w-full relative"
      style={{
        backgroundImage: "url('/pink.png')", // ambil gambar dari public folder
        backgroundSize: "cover", // biar proporsional, tapi bisa kepotong
        // backgroundSize: "100% 100%", // kalau mau dipaksa nutup full
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed", // opsional, biar efek parallax
        backgroundColor: "#e9ecf3ff", // fallback kalau gambar ga kebaca
      }}
    >
      {/* Overlay gradient supaya teks tetap jelas */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-50/70 via-pink-100/60 to-pink-200/50 backdrop-blur-[2px]"></div>

      {/* Konten utama */}
      <div className="relative z-10">
        {/* Judul */}
        <h2 className="text-4xl font-extrabold text-pink-500 text-center mb-4 animate-bounce drop-shadow-lg">
          Tradisionals Food
        </h2>

        {/* Deskripsi */}
        <p className="text-center max-w-2xl mx-auto text-gray-700 mb-8 leading-relaxed">
          Welcome to <strong className="text-pink-600">Miami Store</strong>!
          Here you’ll find{" "}
          <span className="text-pink-400 font-semibold">Makanan Tradisional</span>{" "}
          — Rasakan Kelezatan Disetiap Gigitan dan Rasakan Rempah yang Melimpah 💕
        </p>

        {/* Filter */}
        <div className="flex items-center mt-5 gap-3 justify-end mb-6">
          <span className="text-gray-600 font-medium"> Filter :</span>
          <div className="w-60">
            <Select
              options={categoryOptions}
              isClearable
              placeholder="Choose Your Comfort Food..."
              onChange={(selectOption) => setSelectedCategory(selectOption)}
              value={selectedCategory}
              className="text-sm"
              styles={{
                control: (base) => ({
                  ...base,
                  borderRadius: "9999px",
                  borderColor: "#4a082cff", // pink-300
                  boxShadow: "0 0 6px rgba(149, 18, 83, 0.3)", // soft pink glow
                  "&:hover": { borderColor: "#76093fff" }, // pink-500
                }),
                placeholder: (base) => ({
                  ...base,
                  color: "#b31664ff", // pink-500
                  fontWeight: "500",
                }),
                singleValue: (base) => ({
                  ...base,
                  color: "#a0285eff", // pink-600
                  fontWeight: "600",
                }),
                option: (base, state) => ({
                  ...base,
                  backgroundColor: state.isFocused ? "#fbcfe8" : "white",
                  color: "#7f1042ff",
                  fontWeight: "500",
                }),
              }}
            />
          </div>
        </div>

        {/* Menu Cards */}
        <Menu menuData={filterProducts} />
      </div>
    </div>
  );
}

export default Home;
