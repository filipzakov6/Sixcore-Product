import { Controller, Post, Get, Param, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FollowService } from './follow.service';

@Controller('follow')
@UseGuards(JwtAuthGuard)
export class FollowController {
  constructor(private followService: FollowService) {}

  @Post(':userId')
  toggleFollow(@Req() req, @Param('userId') userId: string) {
    return this.followService.toggleFollow(
      req.user.userId,
      Number(userId),
    );
  }

  @Get(':userId/status')
  isFollowing(@Req() req, @Param('userId') userId: string) {
    return this.followService.isFollowing(
      req.user.userId,
      Number(userId),
    );
  }
}