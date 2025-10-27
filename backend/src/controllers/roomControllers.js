import Room from "../../models/Rooms.js";

export async function getAllRooms(req, res) {
    try {
        const rooms = await Room.find();
        res.status(200).json({rooms});
    }
    catch (error) {
        console.error("Error in getAllRooms controller", error);
        res.status(500).json({message: "Internal server error"});
    }
};

export async function getRoomById(req, res) {
    try {
        const room = await Room.findById(req.params.id);
        if (!room) return res.status(404).json({message: "Room not found"});
    }
    catch (error) {
        console.error("Error in getRoomById controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export async function createRoom(req, res) {
    try {
        const {roomNumber, size, status} = req.body;
        const room = new Room({roomNumber, size, status});

        const saveRoom = await room.save();
        res.status(201).json(saveRoom);
    }
    catch (error) {
        console.error("Error in createRoom controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export async function updateRoom(req, res) {
    try {
        const {roomNumber, size, status} = req.body;
        const updatedRoom = await Room.findByIdAndUpdate(req.params.id);
        
        if (!updatedRoom) return res.status(404).json({message: "Room not found"});
        res.status(200).json(updatedRoom);
    }
    catch (error) {
        console.error("Error in updateRoom controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}
 
export async function deleteRoom(req, res) {
    try {
        const deletedRoom = await Room.findByIdAndDelete(req.params.id);
        
        if (!deletedRoom) res.status(404).json({message: "Room not found"});
        res.status(200).json({message: "Room deleted successfully"});
    }
    catch (error) {
        console.error("Error in deleteRoom controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}