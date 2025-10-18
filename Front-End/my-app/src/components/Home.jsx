import React from 'react'
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className='bg-green-200/40' > 
      {/* --- Header + Navigation --- */}
      <div className="px-16 p-6 rounded-lg bg-green-200/40 ">
        <div className=" border-b border-black pb-6 flex justify-between font-bold  items-center">
          <h1 className="text-3xl font-bold" style={{ color: "#1b4731ff" }}>SKIN SHOP</h1>
          {/* <h1 style={{ color: "#1d6e46ff" }}>...Care & Shine</h1> */}
          <div className="flex gap-8	 ">
          <img src="/search.png" className="w-8 h-8"></img>
          <Link to="/Log">
          <img src="contact.png" className="w-8 h-8" alt="Contact" />
          </Link>

          <img src="shopping-bag.png" className="w-8 h-8"></img>
          <img src="heart.png" className="w-8 h-8"></img>

        </div>
            
        </div>

        <nav>
          <ul className="flex gap-12 justify-center pt-8 text-xl pb-6">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/">STORE</Link></li>
            <li><Link to="/">BRANDS</Link></li>
            <li><Link to="/">ABOUT US</Link></li>
            <li><Link to="/">NEWS</Link></li>
            <li><Link to="/">CONTACT US</Link></li>
          </ul>
        </nav>
      </div>

      {/* --- Section principale --- */}
      <main className=" max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row items-center gap-16 bg-green-200/40 ">
        {/* Bloc Texte */}
        <div className="flex-1 space-y-6 max-w-lg">
          <h1 className="text-5xl   text-gray-900 ">
            Sublimez votre <span className='uppercase'  style={{ color: "#21b351ff" }}>éclat naturel</span>
          </h1>
          <p className="text-gray-700 text-lg">
            Des produits pensés pour révéler votre beauté et prendre soin de vous au quotidien.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <button
              style={{ backgroundColor: "#264234" }}
              className="text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition duration-300 hover:bg-green-700"
            >
              Parcourir les produits
            </button>
            <a
              href="#collection"
              style={{ color: "#264234" }}
              className="text-sm font-medium hover:underline"
            >
              Voir la collection →
            </a>
          </div>
        </div>

        {/* Image stylée */}
        <div className="flex-1 w-full flex justify-center">
          <img
            src="/VVV.jpg"
            alt="Mode et élégance"
            className="rounded-3xl shadow-2xl object-cover w-[380px] h-[460px] md:w-[400px] md:h-[480px] -mt-8"
          />
        </div>
      </main>

  
      {/* --- Section "Why Skin Shop" (titre full width cadre) --- */}
{/* --- Section "Why Skin Shop" (titre full width cadre) --- */}
<section className=" bg-green-200/40 py-24 px-8">
<div className="text-center mb-16">
<h2 className="text-5xl font-bold mb-4  tracking-wide" style={{ color: "#090a09ff" }}>
Why Skin Shop?
</h2>
<p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
Une expérience de soin où pureté, douceur et élégance naturelle se rencontrent.
</p>
</div>


<div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
{/* --- Card 1 --- */}
<div className="bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-xl">
<h3
style={{ backgroundColor: "#264234" }}
className="text-white text-3xl font-semibold mb-6 tracking-wide py-3  mx-auto text-center  shadow-lg hover:bg-green-700 transition duration-300"
>
Ingrédients Naturels
</h3>
<p className="text-gray-600 text-lg leading-relaxed px-12 pb-6 text-center rounded-lg">
Des formules simples et pures, inspirées de la nature, pour une peau lumineuse et équilibrée.
</p>
</div>


{/* --- Card 2 --- */}
<div className="bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-xl">
<h3
style={{ backgroundColor: "#264234" }}
className="text-white text-3xl font-semibold mb-6 tracking-wide py-3   mx-auto text-center  shadow-lg hover:bg-green-700 transition duration-300"
>
Qualité Premium
</h3>
<p className="text-gray-600 text-lg leading-relaxed px-12 pb-6 text-center">
Des textures soyeuses, des résultats prouvés, et une exigence de qualité à chaque étape.
</p>
</div>


{/* --- Card 3 --- */}
<div className="bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-xl">
<h3
style={{ backgroundColor: "#264234" }}
className="text-white text-3xl font-semibold mb-6 tracking-wide py-3   mx-auto text-center   shadow-lg hover:bg-green-700 transition duration-300"
>
Éco-Responsable
</h3>
<p className="text-gray-600 text-lg leading-relaxed px-12 pb-6 text-center">
Un engagement authentique pour des produits respectueux de l’environnement et durables.
</p>
</div>


{/* --- Card 4 --- */}
<div className="bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-xl">
<h3
style={{ backgroundColor: "#264234" }}
className="text-white text-3xl font-semibold mb-6 tracking-wide py-3   mx-auto text-center   shadow-lg hover:bg-green-700 transition duration-300"
>
Soins Personnalisés
</h3>
<p className="text-gray-600 text-lg leading-relaxed px-12 pb-6 text-center">
Des routines pensées pour chaque type de peau, afin de révéler votre beauté naturelle.
</p>
</div>
</div>
</section>


 {/* --- Mission & Vision --- */}
  {/* <div className="  mx-auto text-center mt-12  mb-24"  > 
    <h2 className="text-4xl font-bold text-gray-800 mb-6">Notre mission & vision</h2>
    <p className="text-gray-600 text-lg leading-relaxed">
      Chez Skin Shop, notre mission est de créer des soins qui subliment votre beauté
      naturelle tout en respectant l'environnement. Nous croyons en une beauté consciente,
      éthique et accessible à toutes. Chaque produit est conçu pour allier efficacité,
      pureté et élégance, pour que chaque routine beauté devienne un moment de plaisir.
    </p>

   <div className=" flex justify-center h-96  mt-16 ">
  
         <img
      src="/green.jpg"
      alt="Mission & Vision"
      className='  pt-12  '
 
     />

       <img
      src="/1.jpg"
      alt="Mission & Vision"
            className='rounded-4xl pt-12  '

 
     />

       <img
      src="/2.jpg"
      alt="Mission & Vision"
      className='pt-12   '

 
     />
  </div>
  </div> */}


 <section className=" bg-green-200/40 pt-24 px-8 pb-56">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
    
     <div className="flex-1 flex justify-center">
      <img
        src="/ft.jpg"
        alt="Notre approche"
        className="rounded-3xl h- shadow-xl w-full max-w-md object-cover"
      />
    </div>

    {/* Texte */}
    <div className="flex-1 text-center md:text-left">
      <h2 className="text-5xl font-bold   tracking-wide mb-6" style={{ color: "#090a09ff" }}>Notre approche</h2>
      <p className="text-gray-600 text-lg leading-relaxed mb-4">
        Chez Skin Shop, nous plaçons votre bien-être au cœur de notre démarche. 
        Chaque produit est pensé pour allier efficacité, pureté et élégance.
      </p>
      <p className="text-gray-600 text-lg leading-relaxed">
        Nous croyons en une beauté consciente, respectueuse de votre peau et de l’environnement, 
        afin que chaque routine devienne un véritable moment de plaisir.
      </p>
    </div>

  </div>
</section>



 





{/* --- Footer Élégant Noir --- */}
<footer className="bg-black text-white  py-12  ">
  <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-3 gap-10 items-start">
    {/* --- Colonne 1 : Logo / Description --- */}
    <div>
      <h2 className="text-3xl font-bold tracking-wide mb-3">Skin Shop</h2>
      <p className="text-gray-300 leading-relaxed">
        Des soins naturels, éthiques et efficaces pour sublimer votre peau
        tout en respectant la planète.
      </p>
    </div>

    {/* --- Colonne 2 : Navigation --- */}
    <div className="text-center">
      <h3 className="text-xl font-semibold mb-4 border-b border-gray-500 inline-block pb-1">
        Liens utiles
      </h3>
      <ul className="space-y-2 text-gray-400">
        <li>
          <a href="#" className="hover:text-green-400 transition">Accueil</a>
        </li>
        <li>
          <a href="#" className="hover:text-green-400 transition">Produits</a>
        </li>
        <li>
          <a href="#" className="hover:text-green-400 transition">À propos</a>
        </li>
        <li>
          <a href="#" className="hover:text-green-400 transition">Contact</a>
        </li>
      </ul>
    </div>

    {/* --- Colonne 3 : Réseaux sociaux --- */}
    <div className="md:text-right">
      <h3 className="text-xl font-semibold mb-4 border-b border-gray-500 inline-block pb-1">
        Suivez-nous
      </h3>
      <div className="flex md:justify-end justify-center gap-6 text-2xl">
        <a href="#" className="hover:text-green-400 transition">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="#" className="hover:text-green-400 transition">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="#" className="hover:text-green-400 transition">
          <i className="fab fa-twitter"></i>
        </a>
      </div>
    </div>
  </div>

  {/* --- Ligne séparatrice et Copyright --- */}
  <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
    © 2025 Skin Shop. Tous droits réservés.
  </div>
</footer>


    </div>
  );
}

export default Home;
