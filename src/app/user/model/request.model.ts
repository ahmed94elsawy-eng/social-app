import { Schema, model } from "mongoose";
import { IFriendRequest } from "../interface/request.interface.js";

const schema = new Schema<IFriendRequest>(
    {
        senderId: {type: Schema.Types.ObjectId, ref: 'User', required: true},
        receiverId: {type: Schema.Types.ObjectId, ref: 'User', required: true}
    },
    {
        timestamps: {
            createdAt: true,
        }
    }
)

export const FriendRequest = model<IFriendRequest>('FriendRequest', schema)