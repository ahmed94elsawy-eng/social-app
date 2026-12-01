import {Router} from "express";
import container from "../../lib/di/container"
import { AuthController } from "./controller/auth.controller.js";
import { TOKENS } from "../../lib/di/tokens.js";
// import authController from "./controller/auth.controller";

const authController = container.resolve<AuthController>(TOKENS.AuthController);

export const authRouter = Router();

authRouter.post('/register', authController.register);
authRouter.post('/login', authController.login);

// post('/register', register=()=>{this.authService.register()})