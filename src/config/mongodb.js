import mongoose from "mongoose";
import { ENV } from "./env.js";

if (!ENV.DATABASE_URI) {
    throw new Error('Database URL is not define')
}

const connectToDataBase = async () => {
    try {
        await mongoose.connect(ENV.DATABASE_URI)
        console.log('database successfully connected')
    } catch (error) {
        throw new Error( error.message)
    }
}

export default connectToDataBase;