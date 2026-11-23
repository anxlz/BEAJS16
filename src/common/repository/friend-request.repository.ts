import { FriendRequestModel } from "../../DB/model/index.js";
import type { IFriendRequest } from "../interface/index.js";
import { BaseRepository } from "./base.repository.js";

export class FriendRequestRepository extends BaseRepository<IFriendRequest> {
    constructor() {
        super(FriendRequestModel);
    }
}
