import { model, Schema } from "mongoose";
import { PrivacyEnum } from "../../common/enum/index.js";
import type { IPost } from "../../common/interface/index.js";
import { softDeleteHooks } from "./soft-delete.js";

const postSchema = new Schema<IPost>(
    {
        // Cloud Folder Id
        folderId: { type: Number },
        content: { type: String, maxlength: 2000, trim: true },
        attachments: [{ type: String }],
        mentions: [{ type: Schema.Types.ObjectId, ref: "User" }],
        allowShare: { type: Boolean, default: true },
        privacy: {
            type: Number,
            enum: [PrivacyEnum.PUBLIC, PrivacyEnum.FRIENDS, PrivacyEnum.ONLY_ME],
            default: PrivacyEnum.PUBLIC
        },
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        deletedAt: { type: Date },
        deletedBy: { type: Schema.Types.ObjectId, ref: "User" }
    },
    { timestamps: true }
);

postSchema.index({ userId: 1, createdAt: -1 });
postSchema.index({ privacy: 1, createdAt: -1 });
softDeleteHooks(postSchema);

export const PostModel = model<IPost>("Post", postSchema);
