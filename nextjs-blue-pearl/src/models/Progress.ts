// src/models/Progress.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IProgress extends Document {
  userId: string;
  lessonId: string;
  roleSlug?: string;
  levelSlug?: string;
  status: "not_started" | "in_progress" | "completed";
  score?: number | null;
  completedAt?: Date | null;
}

const ProgressSchema = new Schema<IProgress>(
  {
    userId: { type: String, required: true, index: true },
    lessonId: { type: String, required: true, index: true },
    roleSlug: { type: String, required: false },
    levelSlug: { type: String, required: false },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },
    score: { type: Number, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// avoid model recompilation in dev/hot reload
export default (mongoose.models.Progress as mongoose.Model<IProgress>) ||
  mongoose.model<mongoose.Document & IProgress>("Progress", ProgressSchema);
