// 🎮 سرور بازی‌های امن
const express = require('express');
const app = express();

// صفحه اصلی
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html dir="rtl" lang="fa">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>🎮 سرور بازی‌های امن</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: Tahoma, Arial;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          text-align: center;
          padding: 50px 20px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        h1 { font-size: 60px; margin-bottom: 20px; }
        .box {
          background: rgba(255,255,255,0.95);
          color: #333;
          padding: 40px;
          border-radius: 20px;
          margin: 20px auto;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        h2 { color: #6a11cb; margin-bottom: 15px; }
        p { margin: 10px 0; line-height: 1.6; }
        .status {
          background: #00b894;
          color: white;
          padding: 10px 20px;
          border-radius: 50px;
          display: inline-block;
          margin-top: 20px;
        }
        .url {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 10px;
          font-family: monospace;
          margin: 20px 0;
          word-break: break-all;
        }
      </style>
    </head>
    <body>
      <h1>🎮</h1>
      
      <div class="box">
        <h2>✅ سرور بازی‌های امن فعال شد!</h2>
        
        <p><strong>🎯 وضعیت:</strong> آنلاین و آماده</p>
        <p><strong>📡 سرویس:</strong> Express.js + Railway</p>
        <p><strong>🔗 پایگاه:</strong> تلگرام WebApp</p>
        <p><strong>🕐 زمان:</strong> ${new Date().toLocaleString('fa-IR')}</p>
        
        <div class="status">🟢 وضعیت: سالم</div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 2px dashed #ddd;">
          <p><strong>📌 مسیرهای سرور:</strong></p>
          <div class="url">/health ← وضعیت سرور</div>
          <div class="url">/webhook ← وب‌هوک تلگرام</div>
          <div class="url">/api/invite ← سیستم دعوت</div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// بررسی سلامت سرور
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'secure-games-server',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: ['/', '/health', '/webhook', '/api/invite']
  });
});

// وب‌هوک تلگرام
app.post('/webhook/:token', (req, res) => {
  console.log('📩 دریافت وب‌هوک از تلگرام');
  res.json({ success: true, message: 'وب‌هوک دریافت شد' });
});

// سیستم دعوت
app.post('/api/invite/create', (req, res) => {
  res.json({
    success: true,
    message: 'سیستم دعوت فعال است',
    inviteId: 'TEST_' + Date.now()
  });
});

// پورت سرور
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('🚀 سرور بازی‌های امن فعال شد!');
  console.log(`📍 پورت: ${PORT}`);
  console.log(`⏰ زمان: ${new Date().toLocaleString('fa-IR')}`);
});