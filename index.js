const express = require('express'); 
const connectDB = require('./db');

require('dotenv').config();

const userRoutes = require('./routes/user');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to my posts api!');
});

//ROUTES
app.use(express.json());

app.use('/users', userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

connectDB();