const express = require('express');
const Product = require('../models/ProductSchema');  
const router = express.Router();
  
 

 

router.post('/',async (req, res) => {
 
  const { title,brand, activeIngredients,price } = req.body;

    if(!title ||! brand || ! activeIngredients || !price ) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    const newProduct = await Product.create({
        title,
        brand,
        activeIngredients,
        price,
             });
    res.status(201).json(newProduct);
    
})



router.delete("/:id",async(req,res)=>{


    const {id} = req.params;

    try{
        const deletedRecepie = await Product.findByIdAndDelete(id);
        if(!deletedRecepie){
            return res.status(404).json({ error: 'Recipe not found' });
        }
        res.status(200).json({ message: 'Recipe deleted successfully' });
        

    }
    catch(err){
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }})




// PUT /product/:id => Mettre à jour un produit
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, brand, activeIngredients, price } = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { title, brand, activeIngredients, price },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Produit non trouvé" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});
;


 
module.exports = router;