import mongoose from 'mongoose'

async function dbConnection() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully")
  } catch (error) {
    console.log(error.message || "Database is not connected!")
  }
}

export default dbConnection;