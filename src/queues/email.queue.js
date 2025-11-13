import { Queue } from 'bullmq';
import { redisConfig } from '../configs/redis.config.js';

export const emailQueue = new Queue('email-queue', {
  connection: redisConfig,
});