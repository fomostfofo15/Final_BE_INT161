const { studentDB } = require("../data-access/student.db");

const studentService = {
    getStudentsBySubjectId: async (subjectId) => {
        return studentDB.findBySubjectId(subjectId);
    },
};

module.exports = { studentService };
