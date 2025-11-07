const mongoose= require("mongoose")

const connectDB=async()=>{
try {
         await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hrms_dashboard')
    console.log("mongodb connected")
} catch (error) {
    
    console.error(error)

}
}

module.exports=connectDB

