const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const TMDB_API_KEY = '851abf359ef2eca67cf6b53bdbb81b67';
const TMDB_BASE = 'https://api.themoviedb.org/3';
const RAPIDAPI_KEY = '4224487c5amsh3a28acfd8b588b3p14c30bjsn12fc2a78d9fb';

app.get('/api/movies/search', async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/search/movie`, { params: { api_key: TMDB_API_KEY, query: req.query.q } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/trending', async (_, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/trending/movie/week`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/now-playing', async (_, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/now_playing`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/upcoming', async (_, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/upcoming`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/top-rated', async (_, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/top_rated`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/discover/genre', async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/discover/movie`, { params: { api_key: TMDB_API_KEY, with_genres: req.query.genre_id, page: req.query.page || 1 } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/genres', async (_, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/genre/movie/list`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/:id', async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/${req.params.id}`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/:id/credits', async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/${req.params.id}/credits`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/:id/videos', async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/${req.params.id}/videos`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/movies/:id/providers', async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/movie/${req.params.id}/watch/providers`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/movies/:id/rating', async (req, res) => {
  try {
    const { data } = await axios.post(`${TMDB_BASE}/movie/${req.params.id}/rating`, { value: req.body.rating }, { params: { api_key: TMDB_API_KEY }, headers: { 'Content-Type': 'application/json;charset=utf-8' } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/movies/:id/rating', async (req, res) => {
  try {
    const { data } = await axios.delete(`${TMDB_BASE}/movie/${req.params.id}/rating`, { params: { api_key: TMDB_API_KEY } });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/actors/bio', async (req, res) => {
  try {
    const searchRes = await axios.get('https://online-movie-database.p.rapidapi.com/auto-complete', {
      params: { q: req.query.name },
      headers: { 'x-rapidapi-key': RAPIDAPI_KEY, 'x-rapidapi-host': 'online-movie-database.p.rapidapi.com' }
    });
    const actor = searchRes.data.d?.[0];
    if (!actor) return res.status(404).json({ error: 'Actor not found' });
    const bioRes = await axios.get('https://online-movie-database.p.rapidapi.com/actors/v2/get-bio', {
      params: { nconst: actor.id, country: 'US', language: 'en-US' },
      headers: { 'x-rapidapi-key': RAPIDAPI_KEY, 'x-rapidapi-host': 'online-movie-database.p.rapidapi.com' }
    });
    res.json({ actor, bio: bioRes.data });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🎬 CineVerse running on http://localhost:${PORT}`));