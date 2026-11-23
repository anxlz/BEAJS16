import { UserModel } from "../../DB/model/index.js";
import type { IUser } from "../interface/index.js";
import { BaseRepository } from "./base.repository.js";

export const MAX_FCM_TOKENS = 10;

export class UserRepository extends BaseRepository<IUser> {
    constructor() {
        super(UserModel);
    }

    // One Owner Only
    async addFcmToken(userId: string, token: string): Promise<void> {
        await this.updateMany({ _id: { $ne: userId }, fcmTokens: token }, { $pull: { fcmTokens: token } });
        await this.updateOne({ _id: userId }, { $pull: { fcmTokens: token } });
        await this.updateOne({ _id: userId }, { $push: { fcmTokens: { $each: [token], $slice: -MAX_FCM_TOKENS } } });
    }

    async removeFcmToken(userId: string, token: string): Promise<void> {
        await this.updateOne({ _id: userId }, { $pull: { fcmTokens: token } });
    }
}
