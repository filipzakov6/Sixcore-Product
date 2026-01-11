import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Param,
  UseGuards,
} from '@nestjs/common';
import { TweetService } from './tweet.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  createTweet(@Req() req, @Body('content') content: string) {
    return this.tweetService.createTweet(req.user.userId, content);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getAll(@Req() req) {
    return this.tweetService.getAllTweets(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMyTweets(@Req() req) {
    return this.tweetService.getUserTweets(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/like')
  likeTweet(@Req() req, @Param('id') id: string) {
    return this.tweetService.likeTweet(req.user.userId, Number(id));
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/retweet')
  retweetTweet(@Req() req, @Param('id') id: string) {
    return this.tweetService.retweetTweet(req.user.userId, Number(id));
  }
}