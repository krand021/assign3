# Art Data API

COMP 3612 — Assignment 3

## Overview

API for getting paintings, artists and galleries. The server uses Node.js and Express to return JSON data from the three supplied files. JavaScript array methods are used to search and filter the data, including nested artist, gallery and color information.

## Built with

- Node.js
- Express
- JavaScript
- JSON
- Render

## API endpoints

| Endpoint | Description |
| --- | --- |
| `/api/paintings` | All paintings |
| `/api/painting/:id` | One painting by ID |
| `/api/painting/gallery/:id` | Paintings in a gallery |
| `/api/painting/artist/:id` | Paintings by an artist |
| `/api/painting/year/:min/:max` | Paintings in an inclusive year range |
| `/api/painting/title/:text` | Paintings with matching title text (case insensitive) |
| `/api/painting/color/:name` | Paintings with a matching dominant color name (case insensitive); also supports hex values |
| `/api/artists` | All artists |
| `/api/artists/:country` | Artists by nationality (case insensitive) |
| `/api/galleries` | All galleries |
| `/api/galleries/:country` | Galleries by country (case insensitive) |

## Test links

Hosted API: [Render service](https://comp3612-assignment3-bzs0.onrender.com)

| Test request | Expected response |
| --- | --- |
| [/api/paintings](https://comp3612-assignment3-bzs0.onrender.com/api/paintings) | 331 paintings |
| [/api/painting/433](https://comp3612-assignment3-bzs0.onrender.com/api/painting/433) | Single painting object |
| [/api/painting/43374534856](https://comp3612-assignment3-bzs0.onrender.com/api/painting/43374534856) | 404 JSON message |
| [/api/painting/gallery/7](https://comp3612-assignment3-bzs0.onrender.com/api/painting/gallery/7) | 25 paintings |
| [/api/painting/gallery/43374534856](https://comp3612-assignment3-bzs0.onrender.com/api/painting/gallery/43374534856) | 404 JSON message |
| [/api/painting/artist/106](https://comp3612-assignment3-bzs0.onrender.com/api/painting/artist/106) | 6 paintings |
| [/api/painting/artist/43374534856](https://comp3612-assignment3-bzs0.onrender.com/api/painting/artist/43374534856) | 404 JSON message |
| [/api/painting/year/1850/1900](https://comp3612-assignment3-bzs0.onrender.com/api/painting/year/1850/1900) | 100 paintings |
| [/api/painting/year/2200/2400](https://comp3612-assignment3-bzs0.onrender.com/api/painting/year/2200/2400) | 404 JSON message |
| [/api/painting/title/self](https://comp3612-assignment3-bzs0.onrender.com/api/painting/title/self) | 16 paintings |
| [/api/painting/title/dfjkghdfkgh](https://comp3612-assignment3-bzs0.onrender.com/api/painting/title/dfjkghdfkgh) | 404 JSON message |
| [/api/painting/color/NAPA](https://comp3612-assignment3-bzs0.onrender.com/api/painting/color/NAPA) | 16 paintings |
| [/api/painting/color/coffee%20bean](https://comp3612-assignment3-bzs0.onrender.com/api/painting/color/coffee%20bean) | 6 paintings |
| [/api/painting/color/kcvhvxchbkcj](https://comp3612-assignment3-bzs0.onrender.com/api/painting/color/kcvhvxchbkcj) | 404 JSON message |
| [/api/artists](https://comp3612-assignment3-bzs0.onrender.com/api/artists) | 78 artists |
| [/api/artists/Netherlands](https://comp3612-assignment3-bzs0.onrender.com/api/artists/Netherlands) | 16 artists |
| [/api/artists/sdfjjsdf](https://comp3612-assignment3-bzs0.onrender.com/api/artists/sdfjjsdf) | 404 JSON message |
| [/api/galleries](https://comp3612-assignment3-bzs0.onrender.com/api/galleries) | 35 galleries |
| [/api/galleries/france](https://comp3612-assignment3-bzs0.onrender.com/api/galleries/france) | 3 galleries |
| [/api/galleries/kcvhvxchbkcj](https://comp3612-assignment3-bzs0.onrender.com/api/galleries/kcvhvxchbkcj) | 404 JSON message |
