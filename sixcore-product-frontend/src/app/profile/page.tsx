"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import TweetCard from "@/components/TweetCard";

export default function ProfilePage() {
  const [tweets, setTweets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadTweets() {
    try {
      const data = await api("/tweet/me");
      setTweets(data);
    } catch (err) {
      console.error("Failed to load tweets", err);
    } finally {
      setLoading(false);
    }
  }

  async function likeTweet(id: number) {
    await api(`/tweet/${id}/like`, { method: "POST" });
    loadTweets();
  }

  async function retweetTweet(id: number) {
    await api(`/tweet/${id}/retweet`, { method: "POST" });
    loadTweets();
  }

  useEffect(() => {
    loadTweets();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold mb-4">My Tweets</h1>

      {tweets.length === 0 && (
        <p className="text-gray-500 text-center">No tweets yet.</p>
      )}

      {tweets.map((tweet, index) => (
        <TweetCard
          key={
            tweet.isRetweet
              ? `rt-${tweet.id}-${index}`
              : `tw-${tweet.id}-${index}`
          }
          tweet={tweet}
          isMyTweet={true}
          isFollowing={false}
          onLike={() => likeTweet(tweet.id)}
          onRetweet={() => retweetTweet(tweet.id)}
          onToggleFollow={() => {}}
        />
      ))}
    </div>
  );
}