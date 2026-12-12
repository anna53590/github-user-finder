
"use client";

import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setUser(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username.trim())}`
      );

      if (!response.ok) {
        throw new Error("User not found or API unavailable");
      }

      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black p-10">
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          GitHub User Finder
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Enter GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border rounded p-2 min-w-0 flex-1"
            required
          />

          <button
            type="submit"
            disabled={!username.trim()}
            className="bg-black text-white rounded p-2"
          >
            Search
          </button>
        </form>

        {error && <p className="text-red-500 mt-4">{error}</p>}

        {user && (
          <div className="mt-6">
            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-24 h-24 rounded-full mb-4"
            />

            <h2 className="text-2xl font-bold">
              {user.name || user.login}
            </h2>

            <p>Username: {user.login}</p>
            <p>Bio: {user.bio}</p>
            <p>Repositories: {user.public_repos}</p>
            <p>Followers: {user.followers}</p>
            <p>Following: {user.following}</p>

            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              View GitHub profile
            </a>
          </div>
        )}

      </div>
    </main>
  );
}
