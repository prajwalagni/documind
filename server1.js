import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import OpenAI from 'openai';

// Load environment variables
dotenv.config();

const app = express();
const port = 3000;

// Configuration
app.use(cors());
app.use(express.json());

// In-memory storage for document content
let storedContent = "";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Multer setup for file uploads (storing in memory)
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.mimetype === 'text/plain') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and text files are allowed'));
    }
  }
});

// Routes
app.post('/upload', upload.single('file'), (req, res) => {
  try {
    if (req.body.text) {
      // Handle plain text upload
      storedContent = req.body.text;
    } else if (req.file) {
      // Handle file upload
      // Note: For real PDF parsing in Node, you'd typically use 'pdf-parse'
      // This implementation converts the buffer to string for demonstration
      storedContent = req.file.buffer.toString('utf-8');
    } else {
      return res.status(400).json({ error: "No content provided" });
    }

    res.json({ message: "File uploaded successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/chat', async (req, res) => {
  const { question } = req.body;

  if (!storedContent) {
    return res.status(400).json({ error: "No document uploaded yet." });
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an AI assistant for DocuMind. Answer questions ONLY based on the following document content: \n\n ${storedContent}`
        },
        { role: "user", content: question }
      ],
    });

    res.json({ answer: response.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});