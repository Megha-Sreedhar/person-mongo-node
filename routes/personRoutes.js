const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

// LIST ALL PERSONS
router.get('/', async (req, res) => {
  const persons = await Person.find();
  res.render('list', { persons });
});

// SHOW ADD FORM
router.get('/add', (req, res) => {
  res.render('add');
});

// ADD PERSON
router.post('/add', async (req, res) => {
  await Person.create(req.body);
  res.redirect('/person');
});

// SHOW EDIT FORM
router.get('/edit/:id', async (req, res) => {
  const person = await Person.findById(req.params.id);
  res.render('edit', { person });
});

// UPDATE PERSON
router.post('/edit/:id', async (req, res) => {
  await Person.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/person');
});

// DELETE PERSON
router.get('/delete/:id', async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.redirect('/person');
});

module.exports = router;
