import { Patient } from "../models/patientModel.js";
import { generateDynamicId } from "../utils/generateDynamicId.js";


export const createPatient = async (req, res) => {

    try {
        const { name, email, phone, address } = req.body;
        const id = generateDynamicId();

        const newPatient = new Patient({
            id,
            name,
            email,
            phone,
            address
        });

        await newPatient.save();
        res.status(201).json({
            success: true,
            message:"Patient created successfully",
        });


    } catch (error) {
        
    }
}
