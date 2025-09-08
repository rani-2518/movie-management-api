// import React, { useEffect, useState } from 'react';

// const API_BASE = process.env.REACT_APP_API || 'http://localhost:3001';

// export default function App() {
//   const [movies, setMovies] = useState([]);
//   const [form, setForm] = useState({ title: '', director: '', releaseYear: '', genre: '', rating: '' });

//   const fetchMovies = async () => {
//     const res = await fetch(`${API_BASE}/movies`);
//     const json = await res.json();
//     setMovies(json.items || []);
//   };

//   useEffect(() => { fetchMovies(); }, []);

//   const create = async (e) => {
//     e.preventDefault();
//     const payload = { ...form, releaseYear: form.releaseYear ? parseInt(form.releaseYear) : null, rating: form.rating ? parseFloat(form.rating) : null };
//     await fetch(`${API_BASE}/movies`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
//     setForm({ title: '', director: '', releaseYear: '', genre: '', rating: '' });
//     fetchMovies();
//   };

//   const remove = async (id) => {
//     await fetch(`${API_BASE}/movies/${id}`, { method: 'DELETE' });
//     fetchMovies();
//   };

//   return (
//     <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
//       <h1>Movie Management (MongoDB)</h1>
//       <form onSubmit={create} style={{ marginBottom: 20 }}>
//         <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
//         <input placeholder="Director" value={form.director} onChange={e => setForm({ ...form, director: e.target.value })} />
//         <input placeholder="Year" value={form.releaseYear} onChange={e => setForm({ ...form, releaseYear: e.target.value })} />
//         <input placeholder="Genre" value={form.genre} onChange={e => setForm({ ...form, genre: e.target.value })} />
//         <input placeholder="Rating" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} />
//         <button type="submit">Add</button>
//       </form>

//       <ul>
//         {movies.map(m => (
//           <li key={m._id} style={{ marginBottom: 8 }}>
//             <strong>{m.title}</strong> ({m.releaseYear}) — {m.genre} — Rating: {m.rating}
//             <button onClick={() => remove(m._id)} style={{ marginLeft: 8 }}>Delete</button>
//           </li>
//         ))}
//       </ul>

//       <p>Swagger UI available at <code>/api-docs</code> on the backend server.</p>
//     </div>
//   );
// }


import React, { useEffect, useState } from 'react';

const API_BASE = process.env.REACT_APP_API || 'http://localhost:3001';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({ title: '', director: '', releaseYear: '', genre: '', rating: '' });
  const [editId, setEditId] = useState(null); // track editing

  const fetchMovies = async () => {
    const res = await fetch(`${API_BASE}/movies`);
    const json = await res.json();
    setMovies(json.items || []);
  };

  useEffect(() => { fetchMovies(); }, []);

  const createOrUpdate = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      releaseYear: form.releaseYear ? parseInt(form.releaseYear) : null,
      rating: form.rating ? parseFloat(form.rating) : null,
    };

    if (editId) {
      // Update existing movie
      await fetch(`${API_BASE}/movies/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setEditId(null); // reset editing
    } else {
      // Create new movie
      await fetch(`${API_BASE}/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    setForm({ title: '', director: '', releaseYear: '', genre: '', rating: '' });
    fetchMovies();
  };

  const remove = async (id) => {
    await fetch(`${API_BASE}/movies/${id}`, { method: 'DELETE' });
    fetchMovies();
  };

  const editMovie = (movie) => {
    setForm({
      title: movie.title,
      director: movie.director,
      releaseYear: movie.releaseYear,
      genre: movie.genre,
      rating: movie.rating,
    });
    setEditId(movie._id);
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Movie Management (MongoDB)</h1>
      <form onSubmit={createOrUpdate} style={{ marginBottom: 20 }}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
        <input placeholder="Director" value={form.director} onChange={e => setForm({ ...form, director: e.target.value })} />
        <input placeholder="Year" value={form.releaseYear} onChange={e => setForm({ ...form, releaseYear: e.target.value })} />
        <input placeholder="Genre" value={form.genre} onChange={e => setForm({ ...form, genre: e.target.value })} />
        <input placeholder="Rating" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ title: '', director: '', releaseYear: '', genre: '', rating: '' }); }} style={{ marginLeft: 8 }}>Cancel</button>}
      </form>

      <ul>
        {movies.map(m => (
          <li key={m._id} style={{ marginBottom: 8 }}>
            <strong>{m.title}</strong> ({m.releaseYear}) — {m.genre} — Rating: {m.rating}
            <button onClick={() => remove(m._id)} style={{ marginLeft: 8 }}>Delete</button>
            <button onClick={() => editMovie(m)} style={{ marginLeft: 8 }}>Edit</button>
          </li>
        ))}
      </ul>

      <p>Swagger UI available at <code>/api-docs</code> on the backend server.</p>
    </div>
  );
}
