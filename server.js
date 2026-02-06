const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 5007;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Proxy API requests to platapay-ads dashboard
app.use('/api', createProxyMiddleware({
    target: 'http://localhost:5006',
    changeOrigin: true,
    pathRewrite: {
        '^/api': '/api'
    }
}));

// Proxy n8n webhook requests
app.use('/webhook', createProxyMiddleware({
    target: 'http://localhost:5678',
    changeOrigin: true
}));

// SPA fallback
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🎬 Plata-Ads running on http://localhost:${PORT}`);
});
