const express = require('express');
const router = require('./scripts/art-router.js');

const app = express();

// Register the API routes
router.handleArtistRoutes(app);
router.handleGalleryRoutes(app);
router.handlePaintingRoutes(app);

// provide a simple response at the root URL
app.get('/', (req, resp) => {
    resp.json({ message: 'Art API is running. Visit /api/paintings, /api/artists or /api/galleries.' });
});

// Return JSON for unknown routes as well
app.use((req, resp) => {
    resp.status(404).json({ message: 'API route not found' });
});

// port 8080 for local
const port = process.env.PORT || 8080;
app.listen(port, '0.0.0.0', () => {
    console.log('Server running at port= ' + port);
});
