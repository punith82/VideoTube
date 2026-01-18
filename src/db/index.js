import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connect_DB = async () => {
  try {
    const connectionnn = await mongoose.connect(`${process.env.MONGODB_URI}`);
    console.log(`\n connected ${connectionnn.connection.host}`);
  } catch (error) {
    console.log("MDB's connection error: ", error.message);
    process.exit(1);
  }
};
export default connect_DB;
