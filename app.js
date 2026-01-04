const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// database
mongoose.connect('mongodb://127.0.0.1:27017/personDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// routes
const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);

// redirect root
app.get('/', (req, res) => {
  res.redirect('/person');
});

// server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
