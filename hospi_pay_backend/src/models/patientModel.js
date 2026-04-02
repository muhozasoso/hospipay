import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    // generating automatic unique id for each patient
    id: {
        type: Number,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: false,
        unique: true
    },
    phone: {
        type: String,
        required: false
    },
    address: {
       //type:object to store address details like street, city, state, zip code
       type: Object,
       required:true
    }

});

export const Patient = mongoose.model("Patient", patientSchema);
