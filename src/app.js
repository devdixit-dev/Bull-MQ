import express from 'express';
import emailRoute from './routes/email.route.js';

const app = express();
const port = process.env.PORT

app.use(express.json());
app.use('/api/email', emailRoute);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});

export default app;