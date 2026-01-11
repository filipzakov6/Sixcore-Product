import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { TweetModule } from './tweet/tweet.module';
import { FollowModule } from './follow/follow.module';


@Module({
  imports: [AuthModule, PrismaModule, TweetModule, FollowModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
