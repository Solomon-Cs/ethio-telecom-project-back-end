import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SummaryService } from './summary.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@ApiTags('summary')
@Controller('summary')
export class SummaryController {
  constructor(private readonly summaryService: SummaryService) {}

  // @Get()

  // getSummary(@Req() req, @Query() query: SummaryQueryDto) {
  //   const userId = req.user.id; // from JWT
  //   return this.summaryService.getSummary(userId, query);
  // }

  // ✅ GET /api/summary
  @Get('summary')
  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Get financial summary' })
  getAllSummary(@Query() query: SummaryQueryDto) {
    return this.summaryService.getAllSummary(query);
  }

  // ✅ GET /api/users/:userId/summary
  @Get('users/:userId/summary')
  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Get financial summary by user ID' })
  getSummaryByUserId(
    @Param('userId') userId: string,
    @Query() query: SummaryQueryDto,
  ) {
    return this.summaryService.getSummaryByUserId(userId, query);
  }
}
