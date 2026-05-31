import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Gemini AI client successfully initialized.');
  } catch (err) {
    console.error('Failed to initialize Gemini AI client:', err);
  }
} else {
  console.log('GEMINI_API_KEY is not defined. The app will run in fallback simulation mode.');
}

// 1. Generate Bio Endpoint
app.post('/api/generate-bio', async (req, res) => {
  try {
    if (!ai) {
      return res.status(200).json({ 
        text: `🚀 Creative digital designer, building future experiences at the intersection of aesthetic layouts and custom code. Mocking up the world one template at a time.` 
      });
    }
    const { platform, topic, tone } = req.body;
    
    const prompt = `Generate a premium, engaging social media bio or description tailored for the social platform: "${platform}".
The profile owner is describes as: "${topic || 'Influencer & Designer'}".
The desired tone is: "${tone || 'creative and elegant'}".
If the platform is Instagram, Threads, or TikTok, make it concise, punchy, use line breaks where relevant, and add subtle emojis.
If the platform is Twitter / X, make it under 150 characters.
If the platform is LinkedIn, write a highly professional, compelling job summary / subtitle with accomplishments.
Provide ONLY the bio text as the output. Do not wrap in markdown quotes, backticks, or write explanations. Just print the bio itself.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });
    
    res.json({ text: response.text?.trim() || '' });
  } catch (error: any) {
    console.error('Error generating bio:', error);
    res.status(500).json({ error: error.message || 'Failed to generate bio' });
  }
});

// 2. Generate Feed Posts Endpoint
app.post('/api/generate-posts', async (req, res) => {
  try {
    const { platform, theme, count } = req.body;
    const itemsCount = typeof count === 'number' ? count : 9;
    
    if (!ai) {
      // Return high-quality, themed, mock defaults if key is missing
      const defaultPosts = [];
      const keywords = ['minimalism', 'workspace', 'nature', 'city', 'tech', 'cafe', 'design', 'art', 'flatlay'];
      for (let i = 0; i < itemsCount; i++) {
        defaultPosts.push({
          caption: `Exploring the depths of ${theme || 'digital design'}! Aesthetic details, functional interfaces, and balanced structures. #${platform.replace(/\s+/g, '')} #creative #design`,
          likes: `${Math.floor(Math.random() * 500) + 120}`,
          commentsCount: `${Math.floor(Math.random() * 80) + 12}`,
          imagePrompt: keywords[i % keywords.length] || 'workspace',
          date: `${i + 1}d ago`
        });
      }
      return res.json({ posts: defaultPosts });
    }
    
    const prompt = `Generate exactly ${itemsCount} distinct feed post captions, metadata, and visual prompt tags for a social media profile on ${platform}.
The overall profile theme is: "${theme || 'minimal workspace && technology'}".

For each post, you MUST generate:
1. caption: Appropriate style for ${platform} (use linebreaks/tags for Instagram/TikTok, short wit for Twitter, professional value/insights for LinkedIn).
2. likes: a realistic engagement count representation (e.g. "2.4K", "482", "55").
3. commentsCount: a realistic comment count (e.g., "120", "24", "4").
4. imagePrompt: A brief search/generation keyword phrase representing the visual content of the post (e.g., "aesthetic clean study workspace warm led lighting", "neon laptop screen dark rain", "cozy coffee cup morning vapor journal").
5. date: relative time string (e.g., "3h ago", "Yesterday", "3d ago").

Format your response strictly as a JSON array of objects. Do not wrap it in markdown backticks or enclose in extra explanation. Output only the active JSON payload.
Example Schema:
[
  {
    "caption": "Pristine lines and quiet spaces ...",
    "likes": "1.4K",
    "commentsCount": "56",
    "imagePrompt": "minimal desk succulent journal",
    "date": "2 hours ago"
  }
]`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });
    
    const text = response.text?.trim() || '[]';
    try {
      const posts = JSON.parse(text);
      res.json({ posts });
    } catch (parseError) {
      console.error('JSON parsing failed. Source was:', text);
      res.status(500).json({ error: 'Failed to construct structured post objects. Please try again.' });
    }
  } catch (error: any) {
    console.error('Error in generating posts:', error);
    res.status(500).json({ error: error.message || 'Failed to generate posts' });
  }
});

// 3. Optional Multi-Image Generation Proxy using Gemini 2.5 Image Generator
app.post('/api/generate-image', async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({ error: 'Gemini AI API key not configured for image generation.' });
    }
    const { prompt, aspectRatio } = req.body;
    
    console.log(`Requesting Image model for: "${prompt}" with ratio: ${aspectRatio || '1:1'}`);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt || 'Professional aesthetic minimalist flatlay' }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio || '1:1',
        },
      },
    });
    
    let base64 = null;
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64 = part.inlineData.data;
          break;
        }
      }
    }
    
    if (base64) {
      res.json({ imageUrl: `data:image/png;base64,${base64}` });
    } else {
      res.status(500).json({ error: 'No image byte stream returned from the model.' });
    }
  } catch (error: any) {
    console.error('Error generating image via Gemini:', error);
    res.status(500).json({ error: error.message || 'Failed to generate image over cloud services' });
  }
});

// Expose standalone pure HTML/CSS/JS file and download helper
app.get('/standalone.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'standalone.html'));
});

app.get('/api/download-standalone', (req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename=social-studio-standalone.html');
  res.sendFile(path.join(process.cwd(), 'standalone.html'));
});

app.get('/api/download-pdf', async (req, res) => {
  try {
    const fs = await import('fs');
    const PDFModule = await import('pdfkit');
    const PDFDocument = PDFModule.default;

    const standsFile = path.join(process.cwd(), 'standalone.html');
    let codeContent = '';
    if (fs.existsSync(standsFile)) {
      codeContent = fs.readFileSync(standsFile, 'utf8');
    } else {
      codeContent = 'Standalone HTML source code not found in the workspace!';
    }

    const doc = new PDFDocument({ margin: 40, size: 'A4' });

    // Set headers to trigger direct browser download as a PDF attachment
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="social-studio-standalone-code.pdf"');

    doc.pipe(res);

    // Title / Cover Page
    doc.rect(0, 0, doc.page.width, doc.page.height).fill('#07090e');
    doc.fillColor('#6366f1');
    doc.font('Helvetica-Bold').fontSize(24).text('SOCIAL STUDIO', 40, 160, { align: 'center' });
    doc.fillColor('#fe016a');
    doc.fontSize(18).text('Standalone Application Blueprint', { align: 'center' });
    
    doc.moveDown(2);
    doc.fillColor('#f1f3f9');
    doc.font('Helvetica').fontSize(12).text('A complete, high-fidelity offline profiling simulator and mockup platform.', { align: 'center' });
    doc.moveDown(1);
    doc.text('This PDF document contains the full, pristine, standalone HTML5, CSS3, and JavaScript source code of the application—completely free from React build steps or third-party server runtime dependencies.', { align: 'center', width: doc.page.width - 120 });

    doc.moveDown(3);
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#6366f1');
    doc.text('ENGINE CAPABILITIES:', { align: 'center' });
    doc.font('Helvetica').fontSize(10).fillColor('#94a3b8');
    doc.moveDown(0.5);
    doc.text('• 250+ Social Media Platforms Indexed & Searchable', { align: 'center' });
    doc.text('• Real-time Bio, Statistics, and Feed Post simulation creators', { align: 'center' });
    doc.text('• Pure vector Tailwind CSS implementation with zero build lag', { align: 'center' });
    doc.text('• Interactive mobile device frame preview', { align: 'center' });
    doc.text('• Integrated crisp vector PDF standard print configurations', { align: 'center' });

    doc.moveDown(5);
    doc.fontSize(10).fillColor('#4b5563');
    doc.text('Document Generated on: ' + new Date().toLocaleDateString(), { align: 'center' });
    doc.text('File Name: social-studio-standalone-code.pdf', { align: 'center' });

    // Code pages
    doc.addPage({ margin: 40, size: 'A4' });
    
    // Set up auto background redraw for any newly added page (including overflow pages)
    doc.on('pageAdded', () => {
      doc.rect(0, 0, doc.page.width, doc.page.height).fill('#0f111a');
      doc.fillColor('#f8fafc');
    });

    doc.rect(0, 0, doc.page.width, doc.page.height).fill('#0f111a'); // Initial code page backdrop
    
    // Page Header
    doc.fillColor('#6366f1').font('Helvetica-Bold').fontSize(12).text('STANDALONE ENGINE - SOURCE CODE', 40, 30);
    doc.fillColor('#4b5563').font('Helvetica').fontSize(8).text('File: standalone.html | Single-file zero dependency bundle', 40, 45);
    
    // Draw horizontal separator line
    doc.strokeColor('#1e293b').lineWidth(1).moveTo(40, 55).lineTo(doc.page.width - 40, 55).stroke();

    // Iterate lines with auto-wrapping and auto-paging
    doc.font('Courier').fontSize(8.5).fillColor('#f8fafc');
    doc.y = 70; // Starting elevation

    const lines = codeContent.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const cleanLine = line.replace(/\t/g, '  ');
      
      doc.text(cleanLine, {
        width: doc.page.width - 80,
        lineGap: 2
      });
    }

    doc.end();

  } catch (error: any) {
    console.error('Error generating standalone PDF:', error);
    res.status(500).send('Failed to generate PDF document: ' + error.message);
  }
});

// Vite & Static assets router pipeline
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Start listener
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is successfully running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
