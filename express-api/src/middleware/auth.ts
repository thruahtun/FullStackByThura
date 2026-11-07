import { Request, Response, NextFunction } from 'express';
import { auth } from '../lib/auth';
import { fromNodeHeaders } from 'better-auth/node';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        // Attach session to request object for downstream use
        (req as any).session = session;
        next();
    } catch (error) {
        console.error('Authentication error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};