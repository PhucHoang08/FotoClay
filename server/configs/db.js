import mongoose, { connect } from "mongoose";





const connectDb = async () =>{
    try{
        mongoose.connection.on('connected', () =>console.log("Database connected twin"))
        await mongoose.connect(`${process.env.MONGODB_URL}/fotoclay`)
    }catch (error){
        console.log(error.message)
    }
}

export default connectDb;



