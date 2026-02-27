import express from 'express';
import mongoose from 'mongoose';
import userRoute from './routes/user.route.js';
import productRoute from './routes/product.route.js';
import cartRoute from './routes/cart.route.js';
import cors from 'cors';

const app= express();

mongoose.connect('mongodb+srv://ayushverma7011_db_user:WyJ21iM7yl5YLSSA@cluster0.nxmlfis.mongodb.net/')
.then(()=> console.log("DB IS CONNECTED!"))
.catch(()=> console.log("DB CONNECTION FAILED!"));

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
// app.use('/api/products', productRoute);
// app.use('/api', productRoute);
app.use('/api', userRoute);
app.use('/api', productRoute);
app.use('/api', cartRoute);
 




app.post("/api/login", (req, res) => {
  res.json({ message: "Login OK" });
});

const PORT= 8080;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})

