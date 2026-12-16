// src/models/BadgeEarned.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IBadgeEarned extends Document {
  userId: string;
  badgeKey: string;
  meta?: Record<string, unknown>;
  awardedAt: Date;
}

const BadgeEarnedSchema = new Schema<IBadgeEarned>({
  userId: { type: String, required: true, index: true },
  badgeKey: { type: String, required: true },
  meta: { type: Schema.Types.Mixed },
  awardedAt: { type: Date, default: Date.now },
});

export default (mongoose.models.BadgeEarned as mongoose.Model<IBadgeEarned>) ||
  mongoose.model<IBadgeEarned>("BadgeEarned", BadgeEarnedSchema);
