// Read the supplied JSON files once when the server starts
const path = require('path');
const fs = require('fs');

const readJsonFile = (file) => {
    const jsonPath = path.join(__dirname, '../data', file);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(jsonData);
};

const artists = readJsonFile('artists.json');
const galleries = readJsonFile('galleries.json');
const paintings = readJsonFile('paintings-nested.json');

module.exports = { artists, galleries, paintings };
