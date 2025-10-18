
// import AddProducts from "./components/AddProducts";

// function App() {

//   return (
//     <>
//       <AddProducts/>       
//     </>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddProducts from "./components/AddProducts";
import Home from "./components/Home";
import Authe from "./components/Authe";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Log" element={<Authe />} />

        <Route path="/Admin" element={<AddProducts />} />
        {/* Tu peux ajouter d'autres routes ici, par ex une page d'accueil */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 

