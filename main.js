import express from 'express';
import 'dotenv/config';
import { emailQueue } from './email.queue.js';

const app = express();
const port = process.env.PORT

app.use(express.json());

app.get('/health', (_, res) => {
  res.json({
    success: true,
    uptime: process.uptime()
  });
});

app.post('/send-mail', async (req, res) => {
  try{
    const { email, subject, text } = req.body;

    const job = await emailQueue.add('emailQueue', {
      to: email,
      subject, text
    }, { attempts: 3, delay: 2000 });

    return res.status(202).json({
      success: true,
      message: `Email queued (Job id: ${job.id})`
    });
  }
  catch(err) {
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.listen(port, () => {
  console.log(`Server: ${port}`);
});