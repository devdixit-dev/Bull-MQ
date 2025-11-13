import { Router } from 'express';
import { emailQueue } from '../queues/email.queue.js';

const router = Router();

router.post('/send', async (req, res) => {
  try {
    const { to, subject, text } = req.body;
    if (!to || !subject || !text) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }

    await emailQueue.add(
      'sendEmail',
      { to, subject, text },
      { attempts: 3 }
    );

    res.status(200).json({
      success: true,
      message: 'Email job added to queue',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to queue email',
      error,
    });
  }
});

export default router;
