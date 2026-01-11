"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function TweetComposer({ onTweetCreated }: { onTweetCreated: () => void }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function postTweet() {
    if (!content.trim()) return;
    setLoading(true);

    try {
      await api("/tweet", {
        method: "POST",
        body: JSON.stringify({ content }),
      });

      setContent("");
      onTweetCreated();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-5 border border-blue-100 mb-6">
      <textarea
        placeholder="What's happening?"
        className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="flex justify-end mt-3">
        <button
          disabled={loading}
          onClick={postTweet}
          className="bg-blue-500 hover:bg-blue-600 transition text-white px-5 py-2 rounded-lg shadow-sm disabled:opacity-50"
        >
          {loading ? "Posting..." : "Tweet"}
        </button>
      </div>
    </div>
  );
}