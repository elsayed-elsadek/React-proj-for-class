import express from 'express';
import cors from 'cors';
import authRouter from './router/auth.js';
import noteRouter from './router/note.js';
import connectToMongoDB from "./db/db.js"


const app = express();
const PORT = 3000;

// CORS Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true
}));

// JSON config.
app.use(express.json());


// Auth routes
app.get('/', (req, res) => {
  res.status(200).send('<h1>Server is running! API is available at /api/auth</h1>');
});

app.use('/api/auth', authRouter);
app.use('/api/note', noteRouter);


// Set up MongoDB Database connection
connectToMongoDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running successfully on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB and start server:", error);
    process.exit(1);
  });
