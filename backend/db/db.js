import mongoose from "mongoose";

const connectToMongoDB = async ()=> {
    try{
        await mongoose.connect("mongodb://localhost:27017/secNodeProj");
        console.log("Connected To DataBase");
    }catch(error){
console.log(`Errot while Connecting to DataBase ${error}`);

    }
}
export default connectToMongoDB;