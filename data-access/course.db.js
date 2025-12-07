const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const courseDB = {
    findAll: async ({ skip, take, sortBy, order }) => {
        return prisma.courses.findMany({
            skip,
            take,
            orderBy: { [sortBy]: order },
            include: { subject: true },
        });
    },
};

module.exports = { courseDB };
