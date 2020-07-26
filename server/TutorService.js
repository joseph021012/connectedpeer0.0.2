const TutorTimes = require('./models/TutorTimes')

async function post(req, res) {
    try{
        req.user.subjects = req.body.subjects.sort((a, b) => SubjectList.indexOf(a) - SubjectList.indexOf(b));
        req.user.bio = req.body.bio;
        req.user.tutorAvailability = req.body.tutorAvailability.sort(),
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
}

const SubjectList = [
    "Math",
    "Algebra",
    "Algebra 2",
    "Geometry",
    "Precalculus",
    "AP Statistics",
    "Calculus",
    "AP Calculus AB",
    "AP Calculus BC",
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

module.exports = { post };