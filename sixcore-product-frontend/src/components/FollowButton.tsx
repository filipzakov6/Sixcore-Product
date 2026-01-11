"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Props {
  userId: number; 
}

export default function FollowButton({ userId }: Props) {
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadStatus() {
    try {
      const res = await api(`/follow/${userId}/status`);
      setFollowing(res.following);
    } catch {
    } finally {
      setLoading(false);
    }
  }

  async function toggleFollow() {
    setFollowing((prev) => !prev);
    await api(`/follow/${userId}`, { method: "POST" });
  }

  useEffect(() => {
    loadStatus();
  }, []);

  if (loading) return null;

  return (
    <button
      onClick={toggleFollow}
      className={`text-sm px-3 py-1 rounded-full border transition
        ${
          following
            ? "border-gray-400 text-gray-600 dark:text-gray-300"
            : "border-blue-500 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"
        }`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}