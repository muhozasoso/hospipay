import { users } from "../models/userModel.js";

export const getUsers = async (req, res) => {

    try {
        res.status(200).json({
            success:true,
            message:'Users retrieved successfully',
            data:users
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Error retrieving users'
        });
    }
}

