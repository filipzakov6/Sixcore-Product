"use client";

import { useEffect, useState } from "react";
import TweetCard from "@/components/TweetCard";
import TweetComposer from "@/components/TweetComposer";
import { api } from "@/lib/api";
import { getMyUserId } from "@/lib/auth";

export default function FeedPage() {
  const [tweets, setTweets] = useState<any[]>([]);
  const myUserId = getMyUserId();

  async function loadTweets() {
    const data = await api("/tweet");
    setTweets(data);
  }

  async function toggleFollow(userId: number) {
    await api(`/follow/${userId}`, { method: "POST" });
    loadTweets();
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

  return (
    <div className="space-y-4">
      <TweetComposer onTweetCreated={loadTweets} />

      {tweets.map((t) => (
        <TweetCard
          key={t.id}
          tweet={t}
          isFollowing={t.isFollowing}
          isMyTweet={t.author.id === myUserId}
          onToggleFollow={() => toggleFollow(t.author.id)}
          onLike={() => likeTweet(t.id)}
          onRetweet={() => retweetTweet(t.id)}
        />
      ))}
    </div>
  );
}