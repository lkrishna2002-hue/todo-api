const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const todoRoutes = require('./routes/todoRoutes');

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// health check
app.get('/', (_req, res) => {
  res.send('Todo API is running');
});

// routes
app.use('/api/todos', todoRoutes);

// start server only after DB connection
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
});
