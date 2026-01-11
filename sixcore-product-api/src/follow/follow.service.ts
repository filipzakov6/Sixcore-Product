import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FollowService {
  constructor(private prisma: PrismaService) {}

  async toggleFollow(currentUserId: number, targetUserId: number) {
    if (currentUserId === targetUserId) {
      throw new BadRequestException("You can't follow yourself");
    }

    const existing = await this.prisma.follow.findFirst({
      where: {
        followerId: currentUserId,
        followingId: targetUserId,
      },
    });

    if (existing) {
      await this.prisma.follow.delete({
        where: { id: existing.id },
      });

      return { followed: false };
    }

    await this.prisma.follow.create({
      data: {
        followerId: currentUserId,
        followingId: targetUserId,
      },
    });

    return { followed: true };
  }

  async isFollowing(currentUserId: number, targetUserId: number) {
    const follow = await this.prisma.follow.findFirst({
      where: {
        followerId: currentUserId,
        followingId: targetUserId,
      },
    });

    return { following: !!follow };
  }
}