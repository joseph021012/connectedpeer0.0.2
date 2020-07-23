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
    if(logged_in){
      var user_data = {
        logged_in: logged_in,
        email: req.user.email,
        displayName: req.user.displayName,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        image: req.user.image,
        hours: req.user.hours,
        grade: req.user.grade,
        contacts: req.user.contacts
      }
      res.json(user_data)
    } else res.json({})
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
})

router.post('/updateUser', async (req, res) => {
  try{
    req.user.displayName = req.body.displayName || req.user.displayName;
    req.user.firstName = req.body.firstName || req.user.firstName;
    req.user.lastName = req.body.lastName || req.user.lastName;
    req.user.image = req.body.image || req.user.image;
    req.user.hours = req.body.hours || req.user.hours;
    req.user.grade = req.body.grade || req.user.grade;
    req.user.contacts = req.body.contacts || req.user.contacts;
    req.user.subjects = req.body.subjects || req.user.subjects;
    req.user.bio = req.body.bio || req.user.bio;
    req.user.save()
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
})

module.exports = router
