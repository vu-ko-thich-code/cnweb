import mongoose from "mongoose";

// create a schema
const roomSchema = new mongoose.Schema(
    {
        roomNumber: {
            type: String,
            required: true
        },
        size: {
            type: String,
            required: true
        },
        status: {
            type: Number, // 0 for unavailable, 1 for available
            required: true
        },
    },
    { timestamps: true} // createAt, updateAt
)

const Room = mongoose.model("Room", roomSchema);

export default Room;