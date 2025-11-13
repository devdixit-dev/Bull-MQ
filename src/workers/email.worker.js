import { Worker, Job } from 'bullmq';
import { redisConfig } from '../configs/redis.config.js';
import { sendMail } from '../utils/sendMail.js';

export const emailWorker = new Worker(
  'email-queue',
  async (job: Job) => {
    const { to, subject, text } = job.data;

    try {
      await sendMail(to, subject, text);
      console.log(`✅ Email sent to ${to}`);
    } catch (err: any) {
      console.error(`❌ Failed to send email to ${to}:`, err.message);
      throw err; // BullMQ will handle retries
    }
  },
  {
    connection: redisConfig,
    concurrency: 5, // parallel jobs
  }
);

emailWorker.on('completed', (job) => {
  console.log(`🎉 Job ${job.id} completed`);
});

emailWorker.on('failed', (job, err) => {
  console.error(`💥 Job ${job?.id} failed: ${err.message}`);
});
