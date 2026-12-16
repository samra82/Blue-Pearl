// src/lib/mongodb.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable in .env.local");
}

// Use a global cached connection to avoid creating multiple connections in dev
declare global {
  var mongooseCache: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

if (!global.mongooseCache) {
  global.mongooseCache = { conn: null, promise: null };
}

export async function connectToDb() {
  if (global.mongooseCache!.conn) {
    return global.mongooseCache!.conn;
  }

  if (!global.mongooseCache!.promise) {
    global.mongooseCache!.promise = mongoose
      .connect(MONGODB_URI!, {
        // options you may want
        // useNewUrlParser: true,
        // useUnifiedTopology: true,
      })
      .then((m) => m);
  }

  global.mongooseCache!.conn = await global.mongooseCache!.promise;
  return global.mongooseCache!.conn;
}

export async function getDb() {
  await connectToDb();
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("MongoDB connection is not ready");
  }
  return db;
}
