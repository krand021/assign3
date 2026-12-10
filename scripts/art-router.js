/* Route handlers for the three art datasets */
const provider = require('./data-provider.js');
const artists = provider.artists;
const galleries = provider.galleries;
const paintings = provider.paintings;

// All unsuccessful searches return a JSON message
const jsonMessage = (msg) => {
    return { message: msg };
};

const sendMatches = (resp, matches, msg) => {
    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.status(404).json(jsonMessage(msg));
    }
};

const handleArtistRoutes = (app) => {
    // return all artists
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });

    // Search by nationality
    app.get('/api/artists/:country', (req, resp) => {
        // case insensative
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(a => a.Nationality.toLowerCase() === country);
        sendMatches(resp, matches, `No artists found for ${country}`);
    });
};

const handleGalleryRoutes = (app) => {
    // return all galleries
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });

    // Search by gallery country
    app.get('/api/galleries/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(g => g.GalleryCountry.toLowerCase() === country);
        sendMatches(resp, matches, `No galleries found for ${country}`);
    });
};

const handlePaintingRoutes = (app) => {
    // Return all paintings
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });

    // find a single painting by its numeric ID
    app.get('/api/painting/:id', (req, resp) => {
        const id = Number(req.params.id);
        const match = paintings.find(p => p.paintingID === id);
        if (match) {
            resp.json(match);
        } else {
            resp.status(404).json(jsonMessage(`Painting ${req.params.id} not found`));
        }
    });

    // Filter using the gallery ID inside each painting object
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(p => p.gallery.galleryID === id);
        sendMatches(resp, matches, `No paintings found for gallery ${req.params.id}`);
    });

    // Filter using the artist ID inside each painting object
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(p => p.artist.artistID === id);
        sendMatches(resp, matches, `No paintings found for artist ${req.params.id}`);
    });

    // Include paintings from both ends of the requested year range
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
            return resp.status(400).json(jsonMessage('Invalid year range'));
        }
        const matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
        sendMatches(resp, matches, `No paintings found between ${min} and ${max}`);
    });

    // Search for text anywhere in a painting title
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(p => p.title.toLowerCase().includes(text));
        sendMatches(resp, matches, `No painting titles found containing ${text}`);
    });

    // A painting matches if at least one dominant color has the requested name
    // Also accept hex value
    app.get('/api/painting/color/:name', (req, resp) => {
        const name = req.params.name.toLowerCase();
        const matches = paintings.filter(p => {
            const colors = p.details.annotation.dominantColors;
            return colors.some(c => c.name.toLowerCase() === name ||
                c.web.toLowerCase().replace('#', '') === name.replace('#', ''));
        });
        sendMatches(resp, matches, `No paintings found with color ${name}`);
    });
};

module.exports = { handleArtistRoutes, handleGalleryRoutes, handlePaintingRoutes };
