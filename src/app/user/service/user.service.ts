import {ICloudProvider} from "../../../pkg/cloud/cloud.interface";
import {s3CloudProvider} from "../../../lib/cloud/init";
import userRepository, { UserRepository } from "../repository/user.repository";
import {IUser} from "../interface/user.interface";
import * as fs from "node:fs";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
import { BlockListRepository } from "../repository/block-list.repository.js";
import { FriendRequestRepository } from "../repository/friend-request.repository.js";
import { FriendListRepository } from "../repository/friend-list.repository.js";
import { AppError } from "../../../lib/error/error.js";
import { ICacheProvider } from "../../../pkg/cache/cache.interface.js";

@injectable()
export class UserService {


    // private readonly cloudProvider: ICloudProvider = s3CloudProvider;
    // private readonly userRepository = userRepository;
    constructor(@inject(TOKENS.UserRepository) private readonly userRepository:UserRepository,
                @inject(TOKENS.s3CloudProvider)private readonly cloudProvider: ICloudProvider,
                @inject(TOKENS.BlockListRepository) private readonly blockListRepository: BlockListRepository,
                @inject(TOKENS.FriendRequestRepository)private readonly friendRequestRepository: FriendRequestRepository,
                @inject(TOKENS.FriendListRepository)private readonly friendListRepository: FriendListRepository,
                @inject(TOKENS.CacheProvider) private readonly cacheProvider: ICacheProvider

        ){

    }


    uploadProfilePicture = async (file: Express.Multer.File, userId: string) => {
        file.buffer = fs.readFileSync(file.path);
        // upload to cloud
        const key = await this.cloudProvider.uploadFile(file, `users/${userId}`);
        // get user data from DB
        const user = await this.userRepository.getOne({_id: userId}) as IUser;
        // delete old profile picture
        if (user.profilePicturePath) {
            await this.cloudProvider.deleteFile(user.profilePicturePath);
        }
        // update new user profile picture into DB
        await this.userRepository.update({_id: userId}, {profilePicturePath: key});
    }
    generatePresignedUrl = async (file: Partial<Express.Multer.File>, userId: string) => {
        return await this.cloudProvider.generatePresignedUrl(file, `users/${userId}`);
    }

    // userId >> login user >> get from token
    async createFriendRequest(userId: string, receiverId: string){

        const key = `friends: ${userId}`;
        const isFriend = await this.cacheProvider.sIsMember(key, receiverId);
        if (isFriend) throw new AppError('Already friends', 400)

        const isBlocked = await this.blockListRepository.getOne({
            $or: [
                {userId: userId, blockedUserId: receiverId},
                {userId: receiverId, blockedUserId: userId}
            ]
        });
        if (isBlocked) throw new AppError('User is blocked', 403);
        const requestExist = await this.friendRequestRepository.getOne({
            $or: [
                {senderId: userId, receiverId: receiverId},
                {senderId: receiverId, receiverId: userId}
            ]
        });
        if (requestExist) throw new AppError('Friend request already send', 400);
        
        await this.friendRequestRepository.create({
            senderId: userId,
            receiverId: receiverId
        })
    }

    async acceptRequest(userId: string, requestId: string) {

        const friendRequest = await this.friendRequestRepository.getOne({_id: requestId})
        if(!friendRequest) throw new AppError('Friend request not found', 404);

        if (friendRequest.receiverId.toString() !== userId) throw new AppError("not allowed to accept this request", 403)

        await this.friendRequestRepository.delete({_id: requestId});

        await this.friendListRepository.create({userId: userId, friendId: friendRequest.senderId});

        const key1 = `friend:${userId}`;
        const key2 = `friend:${friendRequest.senderId.toString()}`;
        await this.cacheProvider.sAdd(key1, friendRequest.senderId.toString());
        await this.cacheProvider.sAdd(key2, userId)
    }

    async declineRequest(userId: string, requestId: string) {
        const friendRequest = await this.friendRequestRepository.getOne({_id: requestId})
        if(!friendRequest) throw new AppError('Friend request not found', 404);

        if (friendRequest.receiverId.toString() !== userId) throw new AppError("not allowed to decline this request", 403)
        
        await this.friendRequestRepository.delete({_id: requestId});
    }

    async blockUser(userId: string, blockedUserId: string) {

        await this.blockListRepository.create({userId: userId, blockedUserId: blockedUserId})

        this.friendListRepository.delete({$or: [

            {userId: userId,friendId: blockedUserId}, 
            {userId: blockedUserId,friendId: blockedUserId}
        ]
        })

        const key1 = `friend:${userId}`;
        const key2 = `friend:${blockedUserId}`;
        await this.cacheProvider.sRem(key1, blockedUserId);
        await this.cacheProvider.sRem(key2, userId)
    }
}

