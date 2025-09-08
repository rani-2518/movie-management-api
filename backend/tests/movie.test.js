const request = require('supertest');
const app = require('../server');

jest.mock('../src/services/movieService');

const service = require('../src/services/movieService');

describe('Movie API (mocked service)', () => {
  const sample = {
    _id: 'abc123',
    title: 'The Matrix',
    director: 'Wachowski',
    releaseYear: 1999,
    genre: 'Sci-Fi',
    rating: 9
  };

  test('POST /movies - create', async () => {
    service.createMovie.mockResolvedValue(sample);
    const res = await request(app).post('/movies').send({ title: 'The Matrix' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('The Matrix');
  });

  test('GET /movies/:id - found', async () => {
    service.getMovie.mockResolvedValue(sample);
    const res = await request(app).get('/movies/abc123');
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('The Matrix');
  });

  test('GET /movies - list', async () => {
    service.listMovies.mockResolvedValue({ items: [sample], total:1, page:1, pageSize:10 });
    const res = await request(app).get('/movies');
    expect(res.statusCode).toBe(200);
    expect(res.body.items.length).toBe(1);
  });

  test('PUT /movies/:id - update', async () => {
    const updated = { ...sample, title: 'Matrix Reloaded' };
    service.updateMovie.mockResolvedValue(updated);
    const res = await request(app).put('/movies/abc123').send({ title: 'Matrix Reloaded' });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Matrix Reloaded');
  });

  test('DELETE /movies/:id - delete', async () => {
    service.deleteMovie.mockResolvedValue(1);
    const res = await request(app).delete('/movies/abc123');
    expect(res.statusCode).toBe(204);
  });
});
