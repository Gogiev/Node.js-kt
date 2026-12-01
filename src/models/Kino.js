import mongoose, {model} from "mongoose";

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    poster: {
        type: String,
        default: ""
    },
    genre: {
        type: [String], 
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    userId: {
        type: String
    }


});

export default  mongoose.model("Movie", movieSchema);