import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TweetService {
  constructor(private prisma: PrismaService) { }

  createTweet(userId: number, content: string) {
    return this.prisma.tweet.create({
      data: {
        content,
        authorId: userId,
      },
    });
  }

  async getAllTweets(userId: number) {
    const tweets = await this.prisma.tweet.findMany({
      include: {
        author: true,
        likes: true,
        retweets: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const follows = await this.prisma.follow.findMany({
      where: { followerId: userId },
    });

    const followingIds = new Set(follows.map(f => f.followingId));

    return tweets.map(t => ({
      ...t,
      likesCount: t.likes.length,
      retweetsCount: t.retweets.length,
      liked: t.likes.some(l => l.userId === userId),
      retweeted: t.retweets.some(r => r.userId === userId),
      isFollowing: followingIds.has(t.authorId),
    }));
  }

  async getUserTweets(userId: number) {
    const ownTweets = await this.prisma.tweet.findMany({
      where: { authorId: userId },
      include: {
        author: true,
        likes: true,
        retweets: true,
      },
    });

    const retweeted = await this.prisma.retweet.findMany({
      where: { userId },
      include: {
        tweet: {
          include: {
            author: true,
            likes: true,
            retweets: true,
          },
        },
      },
    });

    const retweetedTweets = retweeted.map((rt) => rt.tweet);

    const all = [...ownTweets, ...retweetedTweets].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return all.map((t) => ({
      ...t,
      likesCount: t.likes.length,
      retweetsCount: t.retweets.length,
      liked: t.likes.some((l) => l.userId === userId),
      retweeted: t.retweets.some((rt) => rt.userId === userId),
      isRetweet: t.authorId !== userId, // важно!
    }));
  }

  async likeTweet(userId: number, tweetId: number) {
    const already = await this.prisma.like.findFirst({
      where: { userId, tweetId },
    });

    if (already) {
      await this.prisma.like.deleteMany({ where: { userId, tweetId } });
      return { unliked: true };
    }

    await this.prisma.like.create({
      data: { userId, tweetId },
    });

    return { liked: true };
  }

  async retweetTweet(userId: number, tweetId: number) {
    const existing = await this.prisma.retweet.findFirst({
      where: { userId, tweetId },
    });

    if (existing) {
      await this.prisma.retweet.deleteMany({ where: { userId, tweetId } });
      return { unretweeted: true };
    }

    await this.prisma.retweet.create({
      data: { userId, tweetId },
    });

    return { retweeted: true };
  }
}