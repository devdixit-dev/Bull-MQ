import { Worker } from "bullmq";
import SendMail from "./mailer.service.js";

const worker = new Worker(
  'emailQueue',
  async (job) => {
    const { to, subject, text } = job.data;
    console.log(job.data);

    const res = await SendMail(to, subject, text);
    return res
  },
  {
    connection: {
      host: '127.0.0.1',
      port: '6379'
    }
  }
);

worker.on('completed', job => {
  console.log(`Email job ${job.id} completed`);
});

worker.on('error', (err) => {
  console.log(`Worker error: ${err}`);
});

worker.on('failed', (job, err) => {
  console.log(`Email job ${job.id} failed: ${err}`);
});