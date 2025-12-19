import express from 'express';
import cors from 'cors';
import authRouter from './router/auth.js';
import noteRouter from './router/note.js';
import connectToMongoDB from "./db/db.js"


const app = express();
const PORT = 3000;

// 1. إعدادات CORS
app.use(cors({
  origin: 'http://localhost:5173',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true
}));

// 2. إعدادات قراءة JSON
app.use(express.json()); 

// 3. المسارات

// 👈 إضافة هذا المسار الجديد
app.get('/', (req, res) => {
    res.status(200).send('<h1>Server is running! API is available at /api/auth</h1>');
});

app.use('/api/auth', authRouter);
app.use('/api/note', noteRouter);



// 4. الاتصال بقاعدة البيانات وتشغيل الخادم بعدها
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