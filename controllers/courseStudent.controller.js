const { courseStudentService } = require("../services/courseStudent.service");

const courseStudentController = {
    addCourseForStudent: async (req, res, next) => {
        try {
            const { courseId, studentId, grade } = req.body;
            const result = await courseStudentService.addCourseForStudent({
                courseId,
                studentId,
                grade,
            });

            res.status(201).json(result);
        } catch (err) {
            next(err);
        }
    },

    removeCourseForStudent: async (req, res, next) => {
        try {
            const { courseId, studentId } = req.params;
            await courseStudentService.removeCourseForStudent({ courseId, studentId });
            res.json({ message: "Deleted" });
        } catch (err) {
            next(err);
        }
    },
};

module.exports = { courseStudentController };
