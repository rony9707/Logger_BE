import { Router } from 'express';
const router = Router();
import { createLogs } from '@controller/createLogs';
import { getLiveLogStats } from '@controller/getLiveLogStats';
import { getLogs } from '@controller/getLogs';
router.post('/createLogs', createLogs); //Create logs
router.get('/liveLogStats', getLiveLogStats); //Get live log stats
router.get('/getLogs', getLogs); //Get logs with filters
export default router;
