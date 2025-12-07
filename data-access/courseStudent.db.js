const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const courseStudentDB = {
    add: async ({ courseId, studentId, grade }) => {
        return prisma.course_student.create({
            data: {
                course_id: Number(courseId),
                student_id: Number(studentId),
                grade: Number(grade),
            },
        });
    },

    remove: async ({ courseId, studentId }) => {
        return prisma.course_student.delete({
            where: {
                course_id_student_id: {
                    course_id: Number(courseId),
                    student_id: Number(studentId),
                },
            },
        });
    },
};

module.exports = { courseStudentDB };
