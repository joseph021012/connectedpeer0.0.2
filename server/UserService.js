const User = require('./models/User')

function get(req, res) {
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
            appointments: req.user.appointments,
          }
          res.json(user_data)
        } else res.json({})
      } catch (err) {
        console.error(err)
        res.status(500).send(err);
      }
}

function getWithID(req, res) {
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
              appointments: user.appointments,
            }
            res.json(user_data)
          }
        });
      } catch (err) {
        console.error(err)
        res.status(500).send(err);
      }
}

function update(req, res) {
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
}

module.exports = { get, getWithID, update };