const Movie = require("../models/Movie");

// Add Movie
const createMovie = async (req, res) => {
    try {

        const movie = await Movie.create(req.body);

        res.status(201).json(movie);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Movies
const getMovies = async (req, res) => {

    try {

        const movies = await Movie.find();

        res.json(movies);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createMovie,
    getMovies,
};