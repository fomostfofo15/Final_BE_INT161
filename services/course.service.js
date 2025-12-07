const { courseDB } = require("../data-access/course.db");

const courseService = {
    getCourses: async ({ page, size, sortBy, order }) => {
        const skip = (page - 1) * size;
        const take = size;

        return courseDB.findAll({ skip, take, sortBy, order });
    },
};

module.exports = { courseService };
