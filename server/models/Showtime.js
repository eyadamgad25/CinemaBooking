const mongoose = require("mongoose");

const showtimeSchema = new mongoose.Schema(
{
    movie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
        required: true,
    },

    date: {
        type: Date,
        required: true,
    },

    hall: {
        type: String,
        required: true,
    },

    availableSeats: {
        type: Number,
        required: true,
        default: 100,
    },

    ticketPrice: {
        type: Number,
        required: true,
    },
},
{
    timestamps: true,
}
);

module.exports = mongoose.model("Showtime", showtimeSchema);