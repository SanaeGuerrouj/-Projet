const express = require('express');
const DB =require("./config/connectionDB")



const app = express();
const PORT = process.env.PORT ;
app.use(express.json());

const cors = require('cors');
app.use(cors());


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/product", require('./routes/Product'));
app.use("/api/auth", require("./routes/User.js"));

DB()



  
 
// Connexion MongoDB + Lancement serveur
