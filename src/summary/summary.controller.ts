import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SummaryService } from './summary.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@ApiTags('summary')
@Controller('summary')
export class SummaryController {
  constructor(private readonly summaryService: SummaryService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get financial summary' })
  getSummary(@Req() req, @Query() query: SummaryQueryDto) {
    const userId = req.user.id; // from JWT
    return this.summaryService.getSummary(userId, query);
  }
}
