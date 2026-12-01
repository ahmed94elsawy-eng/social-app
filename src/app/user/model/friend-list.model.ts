import { Schema, model } from "mongoose";
import { IFriendList } from "../interface/friend-list.interface.js";

const schema = new Schema<IFriendList>(
    {
        userId: {type: Schema.Types.ObjectId, ref: 'User', required: true},
        friendId: {type: Schema.Types.ObjectId, ref: 'User', required: true}
    },
    {
        timestamps: {
            createdAt: true,
        }
    }
)

export const FriendList = model<IFriendList>('FriendList', schema)