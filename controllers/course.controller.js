// src/controllers/course.controller.js
const { courseService } = require("../services/course.service");
const courseController = {
    getCourses: async (req, res, next) => {
        try {
            const page = Number(req.query.page) || 1;
            const size = Number(req.query.size) || 5;
            const sortBy = req.query.sortBy || "id";
            const order = req.query.order || "asc";

            const data = await courseService.getCourses({
                page,
                size,
                sortBy,
                order,
            });
            res.json({
                page,
                size,
                sortBy,
                order,
                data,
            });
        } catch (err) {
            next(err);
        }
    },
};
module.exports = { courseController };
