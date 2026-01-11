"use client";

import { useState } from "react";

interface Props {
  tweet: any;
  isMyTweet: boolean;
  isFollowing?: boolean;
  onToggleFollow?: () => void;
  onLike: () => void;
  onRetweet: () => void;
}

export default function TweetCard({
  tweet,
  isFollowing,
  isMyTweet,
  onToggleFollow,
  onLike,
  onRetweet,
}: Props) {
  const [liked, setLiked] = useState(tweet.liked);
  const [retweeted, setRetweeted] = useState(tweet.retweeted);

  return (
    <div className="bg-white dark:bg-gray-900 shadow-sm rounded-xl p-5 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-300 dark:bg-blue-700" />
          <div>
            <p className="font-semibold text-gray-900 dark:text-gray-100">
              {tweet.author.username}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              @{tweet.author.username}
            </p>

            {tweet.isRetweet && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                🔁 Retweeted by you
              </p>
            )}
          </div>
        </div>

        {!isMyTweet && onToggleFollow && (
          <button
            onClick={onToggleFollow}
            className={`px-4 py-1 rounded-full text-sm font-medium transition ${isFollowing
                ? "bg-blue-100 text-blue-700 border border-blue-400"
                : "bg-blue-600 text-white hover:bg-blue-500"
              }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        )}
      </div>

      <p className="mt-3 text-gray-800 dark:text-gray-200">
        {tweet.content}
      </p>

      <div className="flex items-center gap-6 mt-4">
        <button
          onClick={() => {
            setLiked(!liked);
            onLike();
          }}
          className={`flex items-center gap-2 transition ${liked ? "text-red-500" : "text-gray-500 dark:text-gray-400"
            }`}
        >
          ❤️ <span>{tweet.likesCount}</span>
        </button>

        <button
          onClick={() => {
            setRetweeted(!retweeted);
            onRetweet();
          }}
          className={`flex items-center gap-2 transition ${retweeted
            ? "text-green-500"
            : "text-gray-500 dark:text-gray-400"
            }`}
        >
          🔁 <span>{tweet.retweetsCount}</span>
        </button>
      </div>
    </div>
  );
}