import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { RotateCw, PenLine, ImageOff, X } from 'lucide-react';

// Rotation pattern repeats every few cards so the grid doesn't feel random
const TILTS = ['-3deg', '2deg', '-1.5deg', '3deg', '-2deg', '1deg'];

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activePost, setActivePost] = useState(null);

  // Pull in a handwritten-style font for captions/headline
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Patrick+Hand&display=swap';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const getPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:3000/post');
      setPosts(response.data.post ?? []);
    } catch (err) {
      console.error(err);
      setError('Could not load posts right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  // Close the popup on Escape, and lock page scroll while it's open
  useEffect(() => {
    if (!activePost) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activePost]);

  return (
    <div
      className="min-h-screen px-4 py-12 flex flex-col items-center"
      style={{
        backgroundColor: '#EDE6D6',
        backgroundImage:
          'radial-gradient(#00000008 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="w-full max-w-4xl flex items-end justify-between mb-10">
        <div className="flex items-center gap-3">
          <div
            className="px-4 py-1 bg-[#C1440E] text-white text-2xl -rotate-2 shadow-md"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            the feed
          </div>
          <PenLine className="h-5 w-5 text-[#8A7F68]" />
        </div>
        <button
          type="button"
          onClick={getPosts}
          disabled={loading}
          className="flex items-center gap-2 text-sm text-[#5C5546] hover:text-[#C1440E] disabled:opacity-50 transition"
        >
          <RotateCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          refresh
        </button>
      </div>

      {loading && posts.length === 0 && (
        <p
          className="text-[#8A7F68] text-2xl mt-10"
          style={{ fontFamily: "'Caveat', cursive" }}
        >
          fetching the good stuff...
        </p>
      )}

      {!loading && error && (
        <p className="text-[#B23A3A] text-sm mt-10">{error}</p>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="flex flex-col items-center gap-3 mt-10 text-[#8A7F68]">
          <ImageOff className="h-6 w-6" />
          <p className="text-2xl" style={{ fontFamily: "'Caveat', cursive" }}>
            nothing pinned up yet
          </p>
        </div>
      )}

      <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 place-items-center">
        {posts.map((po, i) => (
          <div
            key={po._id}
            onClick={() => setActivePost(po)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setActivePost(po)}
            className="bg-white p-3 pb-5 w-56 shadow-[0_6px_14px_rgba(0,0,0,0.18)] hover:rotate-0 hover:scale-105 transition duration-200 cursor-pointer"
            style={{ transform: `rotate(${TILTS[i % TILTS.length]})` }}
          >
            {po.image ? (
              <img
                src={po.image}
                alt={po.caption || 'Post image'}
                className="w-full h-52 object-cover"
              />
            ) : (
              <div className="w-full h-52 bg-[#EDE6D6] flex items-center justify-center">
                <ImageOff className="h-6 w-6 text-[#B7AD97]" />
              </div>
            )}
            {po.caption && (
              <p
                className="mt-3 text-center text-lg text-[#2B2A28] leading-snug"
                style={{ fontFamily: "'Patrick Hand', cursive" }}
              >
                {po.caption}
              </p>
            )}
          </div>
        ))}
      </div>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative bg-white p-4 pb-6 w-full max-w-md shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close"
              className="absolute -top-3 -right-3 h-9 w-9 rounded-full bg-[#C1440E] text-white flex items-center justify-center shadow-md hover:bg-[#a8390c] transition"
            >
              <X className="h-4 w-4" />
            </button>

            {activePost.image ? (
              <img
                src={activePost.image}
                alt={activePost.caption || 'Post image'}
                className="w-full max-h-[70vh] object-contain bg-[#EDE6D6]"
              />
            ) : (
              <div className="w-full h-64 bg-[#EDE6D6] flex items-center justify-center">
                <ImageOff className="h-8 w-8 text-[#B7AD97]" />
              </div>
            )}

            {activePost.caption && (
              <p
                className="mt-4 text-center text-2xl text-[#2B2A28] leading-snug"
                style={{ fontFamily: "'Patrick Hand', cursive" }}
              >
                {activePost.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Feed;