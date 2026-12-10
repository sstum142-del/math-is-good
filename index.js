const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>DOMAIN EXPANSION // PROXY</title>
      <style>
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        body {
          background-color: #07070c;
          color: #ffffff;
          height: 100vh;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(255, 23, 68, 0.15), transparent 40%),
            radial-gradient(circle at 80% 50%, rgba(0, 229, 255, 0.15), transparent 40%);
        }

        /* --- INTRO ANIMATION --- */
        #intro-screen {
          position: fixed;
          inset: 0;
          background: #050508;
          z-index: 100;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          animation: fadeOutScreen 0.8s ease-in-out 3.2s forwards;
        }

        .clash-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 30px;
          margin-bottom: 25px;
        }

        .fighter {
          font-size: 2.2rem;
          font-weight: 900;
          letter-spacing: 4px;
          text-transform: uppercase;
          opacity: 0;
        }

        .sukuna {
          color: #ff1744;
          text-shadow: 0 0 20px #ff1744, 0 0 40px #b71c1c;
          animation: slideLeft 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
        }

        .gojo {
          color: #00e5ff;
          text-shadow: 0 0 20px #00e5ff, 0 0 40px #006064;
          animation: slideRight 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
        }

        .hollow-purple {
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 30px 15px #d500f9, 0 0 60px 30px #651fff;
          opacity: 0;
          animation: purpleClash 1.5s ease-out 0.9s forwards;
        }

        .domain-text {
          font-size: 0.95rem;
          letter-spacing: 6px;
          color: #e0e0e0;
          text-transform: uppercase;
          opacity: 0;
          animation: pulseText 1.8s ease-in-out 1.1s forwards;
        }

        /* --- MAIN GUI --- */
        .main-gui {
          width: 90%;
          max-width: 520px;
          background: rgba(18, 18, 28, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          padding: 36px 28px;
          text-align: center;
          box-shadow: 
            -10px 0 30px rgba(255, 23, 68, 0.15),
            10px 0 30px rgba(0, 229, 255, 0.15);
          opacity: 0;
          transform: scale(0.95);
          animation: revealGui 0.8s ease-out 3.3s forwards;
        }

        .badge {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 2px;
          padding: 6px 14px;
          border-radius: 999px;
          background: linear-gradient(90deg, rgba(255,23,68,0.2), rgba(0,229,255,0.2));
          border: 1px solid rgba(255, 255, 255, 0.15);
          margin-bottom: 16px;
          color: #e0b0ff;
        }

        h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 8px;
          background: linear-gradient(90deg, #ff1744, #d500f9, #00e5ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        p {
          color: #9e9eb3;
          font-size: 0.95rem;
          margin-bottom: 26px;
        }

        .search-box {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        input[type="text"] {
          width: 100%;
          padding: 15px 18px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(10, 10, 16, 0.85);
          color: #fff;
          font-size: 1rem;
          outline: none;
          transition: 0.25s;
        }

        input[type="text"]:focus {
          border-color: #d500f9;
          box-shadow: 0 0 15px rgba(213, 0, 249, 0.35);
        }

        button {
          padding: 15px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(90deg, #ff1744, #aa00ff, #00e5ff);
          color: white;
          font-size: 1rem;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.25s;
        }

        button:active {
          transform: scale(0.97);
        }

        .quick-links {
          margin-top: 22px;
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .quick-btn {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ccc;
          padding: 8px 14px;
          border-radius: 10px;
          font-size: 0.8rem;
          font-weight: 600;
          text-decoration: none;
        }

        /* --- KEYFRAMES --- */
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes purpleClash {
          0% { opacity: 0; transform: scale(0.2); }
          50% { opacity: 1; transform: scale(3.5); }
          100% { opacity: 0; transform: scale(8); }
        }
        @keyframes pulseText {
          0% { opacity: 0; letter-spacing: 2px; }
          50% { opacity: 1; letter-spacing: 6px; }
          100% { opacity: 0; }
        }
        @keyframes fadeOutScreen {
          to { opacity: 0; visibility: hidden; pointer-events: none; }
        }
        @keyframes revealGui {
          to { opacity: 1; transform: scale(1); }
        }
      </style>
    </head>
    <body>

      <!-- INTRO SCREEN -->
      <div id="intro-screen">
        <div class="clash-container">
          <div class="fighter sukuna">SUKUNA</div>
          <div class="hollow-purple"></div>
          <div class="fighter gojo">GOJO</div>
        </div>
        <div class="domain-text">Domain Expansion</div>
      </div>

      <!-- MAIN GUI -->
      <div class="main-gui">
        <div class="badge">CURSED TECHNIQUE // GATEWAY</div>
        <h1>Limitless & Shrine</h1>
        <p>Enter a full URL below to fetch the page</p>
        
        <form class="search-box" action="/proxy" method="get">
          <input type="text" name="url" id="urlInput" placeholder="https://example.com" required />
          <button type="submit">EXPAND DOMAIN</button>
        </form>

        <div class="quick-links">
          <a href="/proxy?url=https://wikipedia.org" class="quick-btn">Wikipedia</a>
          <a href="/proxy?url=https://example.com" class="quick-btn">Example.com</a>
        </div>
      </div>

    </body>
    </html>
  `);
});

app.get('/proxy', async (req, res) => {
  let targetUrl = req.query.url;
  if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
    targetUrl = 'https://' + targetUrl;
  }
  try {
    const response = await axios.get(targetUrl);
    res.send(response.data);
  } catch (error) {
    res.send(`
      <body style="background:#07070c;color:#ff1744;font-family:sans-serif;text-align:center;padding-top:20%;">
        <h2>Domain Collapsed</h2>
        <p style="color:#ccc;">Could not load that site. Try a simpler webpage.</p>
        <a href="/" style="color:#00e5ff;">Go Back</a>
      </body>
    `);
  }
});

app.listen(PORT, '0.0.0.0', () => console.log('Server running'));
