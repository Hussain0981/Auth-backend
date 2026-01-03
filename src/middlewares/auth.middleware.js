// middlewares/auth.middleware.js
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { errorRes } from '../utils/apiResponse.js';

export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return errorRes(res, "Unauthorized, token missing", 401);
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, ENV.SECRET_CODE);        
        req.user = decoded;
        next();
        
    } catch (err) {
        return errorRes(res, "Unauthorized, token invalid or expired", 401);
    }
};
