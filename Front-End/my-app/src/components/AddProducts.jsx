// // 

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';





// function AddProducts() {

//   const navigate = useNavigate();
//   const [product, setProduct] = useState({});

//   const onHandleChange = (e) => {
//     let val;
//     if (e.target.name === "activeIngredients") {
//       val = e.target.value.split(",").map(i => i.trim());
//     } else {
//       val = e.target.value;
//     }
//     setProduct(prev => ({ ...prev, [e.target.name]: val }));
//   };

//   const onHandleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//         axios.post("http://localhost:3000/product", product)


//               const formData = new FormData();
//              formData.append('title', product.title);
//              formData.append('Marque', product.activeIngredients);
//             formData.append(' ', product.price);

//       navigate("/");

//     } catch (error) {
//       console.error("Erreur :", error);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded-2xl">
//       <h2 className="text-xl font-semibold mb-4 text-center">
//         Ajouter un produit skincare
//       </h2>

//       <form onSubmit={onHandleSubmit} className="flex flex-col gap-3">
//         <input
//           name="title"
//           onChange={onHandleChange}
//           placeholder="Titre du produit"
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           name="brand"
//           onChange={onHandleChange}
//           placeholder="Marque"
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           name="activeIngredients"
//           onChange={onHandleChange}
//           placeholder="Ingrédients actifs (séparés par virgule)"
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           name="price"
//           type="number"
//           onChange={onHandleChange}
//           placeholder="Prix (en DH)"
//           className="border p-2 rounded"
//           required
//         />
//         <button
//           type="submit"
//           className="bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
//         >
//           Ajouter le produit
//         </button>
//       </form>
//  {console.log(product)}





 

 
//     </div>
 
//   );
// }

// export default AddProducts;



import React, { useState, useEffect } from 'react';
import axios from 'axios';
import bgFormImg from '/bg4.jpg'; // ton image dans public

function AddProducts() {
  const [product, setProduct] = useState({
    title: "",
    brand: "",
    activeIngredients: [],
    price: ""
  });

  const [allProducts, setAllProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null); // pour savoir si on modifie

  // Charger les produits existants
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/product");
        setAllProducts(res.data);
      } catch (error) {
        console.error("Erreur lors du chargement des produits :", error);
      }
    };
    fetchProducts();
  }, []);

  // Gérer les changements dans les inputs
  const onHandleChange = (e) => {
    let val;
    if (e.target.name === "activeIngredients") {
      val = e.target.value.split(",").map(i => i.trim());
    } else {
      val = e.target.value;
    }
    setProduct(prev => ({ ...prev, [e.target.name]: val }));
  };

  // Ajouter ou mettre à jour un produit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        // Mise à jour
        const res = await axios.put(
          `http://localhost:3000/product/${editingProduct._id}`,
          product
        );
        setAllProducts(prev =>
          prev.map(p => (p._id === editingProduct._id ? res.data : p))
        );
        setEditingProduct(null);
      } else {
        // Ajout
        const res = await axios.post("http://localhost:3000/product", product);
        setAllProducts(prev => [...prev, res.data]);
      }
      setProduct({ title: "", brand: "", activeIngredients: [], price: "" });
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  // Supprimer un produit
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/product/${id}`);
      setAllProducts(prev => prev.filter(p => p._id !== id));
    } catch (error) {
      console.error("Erreur suppression :", error);
    }
  };

  // Sélectionner un produit pour modification
  const editProduct = (p) => {
    setEditingProduct(p);
    setProduct({
      title: p.title,
      brand: p.brand,
      activeIngredients: p.activeIngredients,
      price: p.price
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 bg-white">

      {/* Titre principal */}
      <h2 className="text-4xl font-extrabold text-center mb-4 bg-[#221400ff] bg-clip-text text-transparent drop-shadow-md">
        Tableau de bord Admin
      </h2>
      <div className="w-24 h-1 bg-[#b0f2b6] rounded-full mb-10"></div>

      {/* Formulaire + image */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 w-full max-w-6xl mb-12">
        
        {/* Image */}
        <div className="lg:w-1/2 w-full flex justify-center">
          <img
            src={bgFormImg}
            alt="Background Form"
            className="rounded-xl shadow-lg object-cover w-full max-w-md h-[400px]"
          />
        </div>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full lg:w-1/2 p-8 rounded-xl shadow-md border border-[#b0f2b6]"
        >
          <input
            name="title"
            value={product.title}
            onChange={onHandleChange}
            placeholder="Titre du produit"
            className="p-3 rounded-lg border w-full border-[#b0f2b6]"
            required
          />
          <input
            name="brand"
            value={product.brand}
            onChange={onHandleChange}
            placeholder="Marque"
            className="p-3 rounded-lg border w-full border-[#b0f2b6]"
            required
          />
          <input
            name="activeIngredients"
            value={product.activeIngredients.join(", ")}
            onChange={onHandleChange}
            placeholder="Ingrédients actifs"
            className="p-3 rounded-lg border w-full border-[#b0f2b6]"
            required
          />
          <input
            name="price"
            type="number"
            value={product.price}
            onChange={onHandleChange}
            placeholder="Prix (en DH)"
            className="p-3 rounded-lg border w-full border-[#b0f2b6]"
            required
          />

          <button
            type="submit"
            className="py-3 rounded-lg font-semibold transition w-full bg-[#b0f2b6] text-white hover:brightness-90"
          >
            {editingProduct ? "Mettre à jour le produit" : "Ajouter le produit"}
          </button>
        </form>
      </div>

      {/* Grille des produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full max-w-6xl">
        {allProducts.length === 0 ? (
          <p className="col-span-3 text-center font-medium text-[#264234ff]">
            Aucun produit ajouté pour l'instant.
          </p>
        ) : (
          allProducts.map((p) => (
            <div
              key={p._id}
              className="flex flex-col rounded-2xl overflow-hidden shadow-lg p-6 w-64 bg-white border-2 border-[#b0f2b6]"
            >
              <h3 className="text-xl font-bold mb-2 text-center text-[#0ee67aff]">{p.title}</h3>
              <p className="text-md font-medium text-center text-[#555]">{p.brand}</p>
              <p className="text-sm text-center mt-2 text-[#777]">
                Ingrédients : {p.activeIngredients.join(", ")}
              </p>
              <p className="mt-4 text-lg font-semibold text-center text-[#b0f2b6]">{p.price} DH</p>

              <div className="flex justify-between mt-4">
                <button
                  className="text-white bg-[#b0f2b6] px-3 py-1 rounded hover:brightness-90"
                  onClick={() => editProduct(p)}
                >
                  Modifier
                </button>
                <button
                  className="text-white bg-red-500 px-3 py-1 rounded hover:brightness-90"
                  onClick={() => deleteProduct(p._id)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AddProducts;
