const express = require('express')
const router = express.Router()
const User = require('../models/User')

// @desc    User
// @route   GET /User
router.get('/', async (req, res) => {
  try {
    res.json(req.isAuthenticated())
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
})

router.get('/user', async (req, res) => {
  try {
    var logged_in = req.isAuthenticated()
    var user_data = {
      logged_in: logged_in,
      displayName: req.user.displayName,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      image: req.user.image,
      hours: req.user.hours,
      contacts: req.user.contacts
    }
    user_data
    res.json(user_data)
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
})

router.post('/update', async (req, res) => {
  try{
    req.user.displayName = req.body.displayName;
    req.user.firstName = req.body.firstName;
    req.user.lastName = req.body.lastName;
    req.user.image = req.body.image;
    req.user.hours = req.body.hours;
    req.user.contacts = req.body.contacts;
    req.user.save()
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
})

module.exports = router
