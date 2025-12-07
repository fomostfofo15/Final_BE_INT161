const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const studentDB = {
    findBySubjectId: async (subjectId) => {
        return prisma.students.findMany({
            where: {
                courses: {
                    some: {
                        course: {
                            subject_id: Number(subjectId)
                        }
                    }
                }
            }
        });
    }
};

module.exports = { studentDB };
