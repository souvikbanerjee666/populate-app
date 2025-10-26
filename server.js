const express = require('express');
const connectDB = require('./database/dbConnect');
const userRoutes = require('./routes/UserRoutes');
const productRoutes = require('./routes/ProductRoutes');

const port = 4000;
const app = express();

app.use(express.json());
app.use('/users', userRoutes);
app.use('/products', productRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});