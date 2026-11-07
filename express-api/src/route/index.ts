import express from 'express'
import apiRoute from './adminRoute'
import adminRoute from './adminRoute'

const router = express.Router();

router.get('/api/v1/admin', adminRoute );

export default router;