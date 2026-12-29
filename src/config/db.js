import mongoose from "mongoose";
import "dotenv/config";

export default async function connect() {
  try {
    const dbUrl = process.env.MONGO_URL || "mongodb://localhost:27017/furniture";
    await mongoose.connect(dbUrl);
    console.log("Успешное подключение к БД");
  } catch (err) {
    console.log("Ошибка при подключении к БД: " + err);
    process.exit(1);
  }
}
