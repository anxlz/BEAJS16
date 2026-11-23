import type { Types } from "mongoose";
import type { PrivacyEnum } from "../enum/index.js";

export interface IPost {
    folderId?: number;
    content?: string;
    attachments?: string[];
    mentions?: Types.ObjectId[];
    allowShare: boolean;
    privacy: PrivacyEnum;
    userId: Types.ObjectId;
    deletedAt?: Date;
    deletedBy?: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}
