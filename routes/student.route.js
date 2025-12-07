const express = require("express");
const { studentController } = require("../controllers/student.controller");

const router = express.Router();

router.get("/:subjectId/students", studentController.getStudentsBySubjectId);

module.exports = router;

