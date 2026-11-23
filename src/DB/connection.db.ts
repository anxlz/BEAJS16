import mongoose from "mongoose";
import { DB_URI } from "../config.js";
import { cacheService } from "../common/service/index.js";
import { CommentModel, FriendRequestModel, NotificationModel, PostModel, UserModel } from "./model/index.js";

export const connectDB = async (): Promise<void> => {
    await mongoose.connect(DB_URI);
    await UserModel.syncIndexes();
    await PostModel.syncIndexes();
    await CommentModel.syncIndexes();
    await NotificationModel.syncIndexes();
    await FriendRequestModel.syncIndexes();
    console.log("DB connected");
};

export const connectRedis = async (): Promise<void> => {
    await cacheService.connect();
};
