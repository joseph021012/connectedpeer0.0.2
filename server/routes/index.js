const express = require('express')
const router = express.Router()
const User = require('../models/User')
const TutorTimes = require('../models/TutorTimes')

// returns logged_in boolean
router.get('/', async (req, res) => {
  try {
    res.json(req.isAuthenticated())
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
});

// returns user data
router.get('/user', async (req, res) => {
  try {
    var logged_in = req.isAuthenticated()
    if(logged_in){
      var userTA = req.user.tutorAvailability
      while(true){
        if(userTA.length===0) break;
        if(userTA[0]< new Date().getTime()) userTA.shift();
        else break;
      }
      if (userTA.length < req.user.tutorAvailability.length) {
        req.user.tutorAvailability = userTA;
        req.user.save();
      }
      var user_data = {
        logged_in: logged_in,
        _id: req.user._id,
        email: req.user.email,
        displayName: req.user.displayName,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        image: req.user.image,
        hours: req.user.hours,
        grade: req.user.grade,
        contacts: req.user.contacts,
        subjects: req.user.subjects,
        bio: req.user.bio,
        tutorAvailability: userTA,
      }
      res.json(user_data)
    } else res.json({})
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
});

// returns some users data
router.get('/user/:id', async (req, res) => {
  try {
    let id = req.params.id;
    User.findById(id, (err, user) => {
      if (err) {
        res.json({user_dne: true});
      } else {
        var userTA = user.tutorAvailability
        while(true){
          if(userTA.length===0) break;
          if(userTA[0]< new Date().getTime()) userTA.shift();
          else break;
        }
        if (userTA.length < user.tutorAvailability.length) {
          user.tutorAvailability = userTA;
          user.save();
        }
        var user_data = {
          _id: user._id,
          email: user.email,
          displayName: user.displayName,
          firstName: user.firstName,
          lastName: user.lastName,
          image: user.image,
          hours: user.hours,
          grade: user.grade,
          contacts: user.contacts,
          subjects: user.subjects,
          bio: user.bio,
          tutorAvailability: user.tutorAvailability,
        }
        res.json(user_data)
      }
    });
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
});

// updates user data
router.post('/updateUser', async (req, res) => {
  try{
    req.user.displayName = req.body.displayName || req.user.displayName;
    req.user.firstName = req.body.firstName || req.user.firstName;
    req.user.lastName = req.body.lastName || req.user.lastName;
    req.user.image = req.body.image || req.user.image;
    req.user.hours = req.body.hours || req.user.hours;
    req.user.grade = req.body.grade || req.user.grade;
    req.user.contacts = req.body.contacts || req.user.contacts;
    req.user.subjects = req.body.subjects;
    req.user.bio = req.body.bio || req.user.bio;
    req.user.tutorAvailability = req.body.tutorAvailability || req.user.tutorAvailability,
    req.user.save();
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
});

// creates new tutor post
router.post('/tutorPost', async (req, res) => {
  try{
    req.user.subjects = req.body.subjects;
    req.user.bio = req.body.bio || req.user.bio;
    req.user.tutorAvailability = (req.body.tutorAvailability.length>0)?req.body.tutorAvailability.sort():req.user.tutorAvailability,
    req.user.save();

    for (var i = 0; i < req.body.tutorAvailability.length; i++) {
      let tutorTime = await TutorTimes.findOne({ time: req.body.tutorAvailability[i] });

      if (tutorTime) {
        if (tutorTime.tutors.indexOf(req.user._id) < 0){
          tutorTime.tutors.push(req.user._id);
          tutorTime.save();
        }
      } else {
        tutorTime = new TutorTimes({
          time: req.body.tutorAvailability[i],
          tutors: [req.user._id],
        });
        tutorTime.save();
      }
    }
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
});

const SubjectList = [
  "Math",
  "Algebra",
  "Algebra 2",
  "Geometry",
  "Precalculus",
  "AP Statistics",
  "Calulus",
  "AP Calulus AB",
  "AP Calulus BC",
  "AP Economics Micro",
  "AP Economics Macro",
  "Biology",
  "AP Biology",
  "AP Enviromental Science",
  "Chemistry",
  "AP Chemistry",
  "Physics",
  "AP Physics 1",
  "AP Physics 2",
  "AP Physics C",
  "English",
  "AP English Lang",
  "AP English Lit",
  "AP Psychology",
  "History",
  "AP Human Geography",
  "AP US History",
  "AP European History",
  "AP World History",
  "Spanish",
  "AP Spanish",
  "Chinese",
  "AP Chinese",
  "French",
  "AP French",
  "AP Computer Science P",
  "AP Computer Science A",
]

module.exports = router