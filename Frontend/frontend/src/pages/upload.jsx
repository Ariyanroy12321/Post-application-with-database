import React, { useRef, useState } from 'react';
import { ImagePlus, Send, X, Loader2 } from 'lucide-react';
import axios from 'axios';

const Upload = () => {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError('');
  };

  const clearImage = () => {
    setImage(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetForm = () => {
    setCaption('');
    clearImage();
  };

  const addPost = async () => {
    if (!caption.trim() && !image) return;

    setPosting(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('caption', caption);

      const response = await axios.post('http://localhost:3000/post', formData);

      console.log(response.data);
      resetForm();
    } catch (err) {
      console.error(err);
      setError('Could not post right now. Try again.');
    } finally {
      setPosting(false);
    }
  };

  const canPost = (caption.trim().length > 0 || image) && !posting;

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#0F3D3E] px-4">
      <div className="w-full max-w-md rounded-3xl bg-[#123F40] border border-[#1D5C5D] p-6 shadow-2xl">
        <div className="flex items-center gap-2 mb-5">
          <div className="h-9 w-9 rounded-full bg-[#FF6B4A] flex items-center justify-center">
            <ImagePlus className="h-5 w-5 text-[#0F3D3E]" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-[#F7F3E8] font-semibold text-lg leading-tight">New post</h1>
            <p className="text-[#8FBFC0] text-xs">Share a photo and a thought</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F7F3E8] p-4 space-y-3">
          {preview ? (
            <div className="relative">
              <img
                src={preview}
                alt="Selected upload preview"
                className="w-full h-56 object-cover rounded-xl"
              />
              <button
                type="button"
                onClick={clearImage}
                aria-label="Remove image"
                className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label
              htmlFor="image-upload"
              className="flex flex-col items-center justify-center gap-2 h-40 rounded-xl border-2 border-dashed border-[#C9C0AA] text-[#6B6455] cursor-pointer hover:border-[#FF6B4A] hover:text-[#FF6B4A] transition"
            >
              <ImagePlus className="h-7 w-7" />
              <span className="text-sm font-medium">Add a photo</span>
            </label>
          )}
          <input
            ref={fileInputRef}
            type="file"
            id="image-upload"
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="What's on your mind?"
            rows={3}
            className="w-full resize-none px-4 py-3 rounded-xl border border-[#D9D2BE] bg-white text-[#2A2A26] placeholder-[#9A9282] outline-none focus:border-[#FF6B4A] focus:ring-2 focus:ring-[#FF6B4A]/20 transition"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="button"
            onClick={addPost}
            disabled={!canPost}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FF6B4A] text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FF7E60] transition"
          >
            {posting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Posting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Post
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Upload;