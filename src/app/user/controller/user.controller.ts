import {NextFunction, Request, Response} from "express";
import {UserService} from "../service/user.service";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
import { success } from "zod";

@injectable()
export class UserController {


    // private userService = userService;
    constructor(@inject(TOKENS.UserService) private readonly userService: UserService){

    }


    uploadProfilePic = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const file = req.file as Express.Multer.File;
            console.log({file});
            await this.userService.uploadProfilePicture(file, '6aececbbf7faeef1ccdcb866');
            res.json({message: 'file uploaded successfully', success: true});
        } catch (error) {
            next(error);
        }
    }

    generatePresignedUrl = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {fileName, fileType} = req.body;
            const url = await this.userService.generatePresignedUrl({
                originalname: fileName,
                mimetype: fileType,
            }, '6aececbbf7faeef1ccdcb866');
            res.json({message: "OK", success: true, data: url});
        } catch (error) {
            next(error);
        }
    }

    createFriendRequest = async (req: Request, res: Response, next: NextFunction)=>{
        try{
            const {receiverId} = req.body;
            const userId = req.user?.sub;
            await this.userService.createFriendRequest(userId as string, receiverId);
            res.json({message: "friend request sent", success: true});

        }catch(error){
            next(error);
        }
    }

    acceptRequest = async (req: Request, res: Response, next: NextFunction)=>{
        try{
            const {requestId} = req.params;
            const userId = req.user?.sub;
            await this.userService.acceptRequest(userId as string, requestId as string);
            res.json({message: "friend request accepted", success: true});
        }catch(error){
            next(error)
        }
    }

    declineRequest = async (req: Request, res: Response, next: NextFunction)=>{
        try{
            const {requestId} = req.params;
            const userId = req.user?.sub;
            await this.userService.declineRequest(userId as string, requestId as string);
            res.json({message: "friend request declined", success: true});
        }catch(error){
            next(error)
        }
    }

    blockUser = async (req: Request, res: Response, next: NextFunction)=>{
        try{
            const {blockedUserId} = req.body;
            const userId = req.user?.sub;
            await this.userService.declineRequest(userId as string, blockedUserId as string);
            res.json({message: "block friend successfully", success: true});
        }catch(error){
            next(error)
        }
    }
}

// singleton
