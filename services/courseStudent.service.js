const { courseStudentDB } = require("../data-access/courseStudent.db");

const courseStudentService = {
    addCourseForStudent: async ({ courseId, studentId, grade }) => {
        return courseStudentDB.add({ courseId, studentId, grade });
    },

    removeCourseForStudent: async ({ courseId, studentId }) => {
        return courseStudentDB.remove({ courseId, studentId });
    },
};

module.exports = { courseStudentService };
