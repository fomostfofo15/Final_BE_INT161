const express = require("express");
const { courseStudentController } = require("../controllers/courseStudent.controller");

const router = express.Router();

router.post("/", courseStudentController.addCourseForStudent);
router.delete("/:courseId/:studentId", courseStudentController.removeCourseForStudent);

module.exports = router;
