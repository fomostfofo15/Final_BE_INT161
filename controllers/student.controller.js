const { studentService } = require("../services/student.service");

const studentController = {
    getStudentsBySubjectId: async (req, res, next) => {
        try {
            const subjectId = Number(req.params.subjectId);
            const students = await studentService.getStudentsBySubjectId(subjectId);

            res.json({
                subjectId,
                students,
            });
        } catch (err) {
            next(err);
        }
    },
};

module.exports = { studentController };
