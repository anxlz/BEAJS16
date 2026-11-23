import { model, Schema } from "mongoose";
import type { IFriendRequest } from "../../common/interface/index.js";

const friendRequestSchema = new Schema<IFriendRequest>(
    {
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
        sendTo: { type: Schema.Types.ObjectId, ref: "User", required: true },
        // Empty While Pending
        acceptedAt: { type: Date }
    },
    { timestamps: true }
);

// One Per Pair
friendRequestSchema.index({ createdBy: 1, sendTo: 1 }, { unique: true });
friendRequestSchema.index({ sendTo: 1, createdAt: -1 });

export const FriendRequestModel = model<IFriendRequest>("FriendRequest", friendRequestSchema);
