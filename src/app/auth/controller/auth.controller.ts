import { NextFunction, Request, Response } from "express";
import authService, { AuthService } from "../service/auth.service";
import { setCookies } from "../utils";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens.js";
import { success } from "zod";

@injectable()
export class AuthController {
    // private authService: AuthService = authService;
    constructor(@inject(TOKENS.AuthService) private readonly authService: AuthService) {
    }
    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await this.authService.register(req.body);
            res.status(201).json({ message: 'User created successfully', success: true, data: user });
        } catch (error) {
            next(error);
        }
    };

    verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.authService.verifyAccount(req.body);
            res.status(200).json({ message: 'Account verified successfully', success: true });
        } catch (error) {
            next(error);
        }
    };

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {email, password, fcmToken} = req.body;
            const {accessToken, refreshToken} = await this.authService.login({email, password, fcmToken})
            setCookies(res, accessToken, refreshToken);
            res.json({message: 'User logged in successflly', success: true})

        } catch (error) {
            next(error);
        }
    };
}

// export default new AuthController();