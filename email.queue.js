import { Queue } from 'bullmq';

export const emailQueue = new Queue('emailQueue', {
  connection: {
    host: '127.0.0.1',
    port: 6379
  }
});

emailQueue.on('error', (err) => {
  console.log(`Queue error: ${err}`);
});