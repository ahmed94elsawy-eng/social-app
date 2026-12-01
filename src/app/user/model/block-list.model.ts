import { Schema, model } from "mongoose";
import { IBlockList } from "../interface/block-list.interface.js"; 

const schema = new Schema<IBlockList>(
    {
        userId: {type: Schema.Types.ObjectId, ref: 'User', required: true},
        blockedUserId: {type: Schema.Types.ObjectId, ref: 'User', required: true}
    },
    {
        timestamps: {
            createdAt: true,
        }
    }
)

export const BlockList = model<IBlockList>('BlockList', schema)