require('dotenv').config()
const express = require('express')
const db = require('./models/index')
const userRoutes = require('./routes/user.routes');
const movieRoutes = require('./routes/movie.routes');
const setupSwagger = require('./swagger');

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/api/users', userRoutes);
app.use('/api/movies', movieRoutes);

setupSwagger(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
//create movies
//get all movies
//get movie by id







