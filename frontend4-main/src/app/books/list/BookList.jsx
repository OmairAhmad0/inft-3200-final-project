'use client';

import { useState, useEffect } from 'react';

const API_BASE = `http://${process.env.NEXT_PUBLIC_API_URL || '18.205.20.31'}:${process.env.NEXT_PUBLIC_API_PORT || '8080'}`;

export default function BookListPage() {
  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [isbn, setIsbn] = useState('');
  const [title, setTitle] = useState('');
  const [authorFirstName, setAuthorFirstName] = useState('');
  const [authorLastName, setAuthorLastName] = useState('');
  const [inventory, setInventory] = useState(0);

  const fetchBooks = async () => {
    try {
      const response = await fetch(`${API_BASE}/books`, {
        cache: 'no-store',
      });
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error(error);
      alert('Error fetching books');
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const pause = (ms) => new Promise((res) => setTimeout(res, ms));

  const handleInventoryChange = (isbn, newInventory) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.isbn === isbn ? { ...b, inventory: newInventory } : b
      )
    );
  };

  const handleUpdateClick = async (isbn) => {
    const book = books.find((b) => b.isbn === isbn);
    if (!book) return;

    await fetch(`${API_BASE}/books/update/${isbn}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inventory: book.inventory }),
    });

    await pause(300);
    fetchBooks();
  };

  const handleDeleteClick = async (isbn) => {
    await fetch(`${API_BASE}/books/delete/${isbn}`, {
      method: 'DELETE',
    });

    await pause(300);
    fetchBooks();
  };

  const handleAddBook = async (e) => {
    e.preventDefault();

    await fetch(`${API_BASE}/books/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        isbn,
        title,
        authorFirstName,
        authorLastName,
        inventory,
      }),
    });

    setShowModal(false);
    fetchBooks();
  };

  return (
    <div className="p-6">
      <h1>Books</h1>

      <button onClick={() => setShowModal(true)}>Add</button>

      {books.map((b) => (
        <div key={b.isbn}>
          {b.title} ({b.inventory})
          <input
            type="number"
            value={b.inventory}
            onChange={(e) =>
              handleInventoryChange(b.isbn, Number(e.target.value))
            }
          />
          <button onClick={() => handleUpdateClick(b.isbn)}>Update</button>
          <button onClick={() => handleDeleteClick(b.isbn)}>Delete</button>
        </div>
      ))}

      {showModal && (
        <form onSubmit={handleAddBook}>
          <input placeholder="isbn" onChange={(e) => setIsbn(e.target.value)} />
          <input placeholder="title" onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="first" onChange={(e) => setAuthorFirstName(e.target.value)} />
          <input placeholder="last" onChange={(e) => setAuthorLastName(e.target.value)} />
          <input type="number" onChange={(e) => setInventory(Number(e.target.value))} />
          <button type="submit">Add</button>
        </form>
      )}
    </div>
  );
}
