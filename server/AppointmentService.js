const User = require('./models/User')
const TutorTimes = require('./models/TutorTimes')

async function make(req, res) {
  try{
    User.findById(req.body.appointment[2], (err, tutor) => {
      if (err) res.json({success: false});
      else if (tutor.tutorAvailability.indexOf(req.body.appointment[0])<0) res.json({success: false});
      else if (tutor.appointments.flat().indexOf(req.body.appointment[0])>=0 || tutor.appointments.flat().indexOf(req.body.appointment[0]-1800000)>=0 || tutor.appointments.flat().indexOf(req.body.appointment[0]+1800000)>=0) res.json({success: false});
      else if (req.user.appointments.flat().indexOf(req.body.appointment[0])>=0 || req.user.appointments.flat().indexOf(req.body.appointment[0]-1800000)>=0 || req.user.appointments.flat().indexOf(req.body.appointment[0]+1800000)>=0) res.json({success: false});
      else{
        var tempA = req.user.appointments || [];
        tempA[tempA.length] = req.body.appointment;
        req.user.appointments = tempA.sort((a, b) => a[0] - b[0]);
        req.user.save();
        tempA = tutor.appointments || [];
        tempA[tempA.length] = req.body.appointment;
        tutor.appointments = tempA.sort((a, b) => a[0] - b[0]);
        tutor.save();
        res.json({success: true});
      }
    });
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
}

async function cancel(req, res) {
  try{
    User.findById(req.body[2], (err, user) => {
      if (err) res.json({success: false});
      else{
        req.user.pastAppointments.splice(0,0,req.user.appointments.splice(req.user.appointments.indexOf(req.body),1));
        req.user.save();
        user.pastAppointments.splice(0,0,user.appointments.splice(user.appointments.indexOf(req.body),1));
        user.save();
        res.json({success: true});
      }
    });
  } catch (err) {
    console.error(err)
    res.status(500).send(err);
  }
}

module.exports = { make, cancel };