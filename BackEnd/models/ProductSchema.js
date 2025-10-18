    const mongoose = require('mongoose');

    const SkincareProductSchema = new mongoose.Schema({

        title: {
        type: String,
        required: true
    },

        brand: {
        type: String,
        required: true
    },
         activeIngredients: {
            type: Array,
            required: true
        },
        
 
    price: {
        type: Number,
        required: true
    },

    coverImage: {
        type: String,
       
    },
 

    });

    module.exports = mongoose.model('SkincareProduct', SkincareProductSchema);