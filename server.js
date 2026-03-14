const express = require('express');
const { db, Music } = require('./database/setup');

const isProduction = process.env.NODE_ENV === 'production';

const app = express();
const PORT = isProduction ? process.env.PORT : process.env.PORT_DEV;

app.use(express.json());

async function testConnection() {
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

testConnection();

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});

app.get('/api/tracks', async (req, res) => {
    try {
        const tracks = await Music.findAll();
        res.json(tracks);
    } catch (error) {
        console.error('Error fetching tracks:', error);
        res.status(500).json({ error: 'Failed to fetch tracks' });
    }
});

app.get('/api/tracks/:id', async (req, res) => {
    try {
        const track = await
    Music.findByPk(req.params.id);
    
        if (!track) {
            return res.status(404).json({ error: 'track not found' });
        }
    
        res.json(track);
    } catch (error) {
        console.error('Error fetching track:', error);
        res.status(500).json({ error: 'Failed to fetch track' });
    }
});

app.post('/api/tracks', async (req, res) => {
    try {
        const { songTitle, artistName, albumName, genre,
    duration, releaseYear } = req.body;
    
        const newTrack = await Music.create({
            songTitle, 
            artistName, 
            albumName, 
            genre,
            duration, 
            releaseYear
        });
    
        res.status(201).json(newTrack);
    } catch (error) {
        console.error('Error creating track:', error);
        res.status(500).json({ error: 'Failed to create track' });
    }
});

app.put('/api/tracks/:id', async (req, res) => {
    try {
        const { songTitle, artistName, albumName, genre,
    duration, releaseYear } = req.body;
    
        const [updatedRowsCount] = await Music.update(
            { songTitle, artistName, albumName, genre,
    duration, releaseYear },
            { where: { trackId: req.params.id } }
        );
    
        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'Track not found' });
        }
    
        const updatedTrack = await Music.findByPk(req.params.id);
        res.json(updatedTrack);
    } catch (error) {
        console.error('Error updating Track:', error);
        res.status(500).json({ error: 'Failed to update track' });
    }
});

app.delete('/api/tracks/:id', async (req, res) => {
    try {
        const deletedRowsCount = await Music.destroy({
            where: { trackId: req.params.id }
        });
    
        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
    
        res.json({ message: 'Tracl deleted successfully' });
    } catch (error) {
        console.error('Error deleting track:', error);
        res.status(500).json({ error: 'Failed to delete track' });
  }
});