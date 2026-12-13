import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Headers,
  Req,
  Res,
  Param,
  Session,
} from '@nestjs/common';
import type { Response, Request } from 'express';

@Controller('movies')
export class MovieController {
  @Get()
  findAll(@Query() query: any) {
    return JSON.stringify(query);
  }

  @Post()
  create(@Body() body: { title: string; genre: string }) {
    return body;
  }

  @Get('request')
  getRequestDetails(@Req() req: Request) {
    return req;
  }

  @Get('response')
  getResponseDetails(@Res() res: Response) {
    return res.status(201).json({ message: 'hello from response!' });
  }

  @Get('headers')
  getHeaders(@Headers() headers: any) {
    return JSON.stringify(headers);
  }

  @Get('user-agent')
  getHeadersAgent(@Headers('user-agent') userAgent: string) {
    return userAgent;
  }

  @Get('query')
  getQuery(@Query() query: Record<string, string | string[]>) {
    return query;
  }

  @Get('body')
  getBody(@Body() body: any) {
    return JSON.stringify(body);
  }

  @Get('session')
  getSession(@Session() session: any) {
    return JSON.stringify(session);
  }

  @Get(':param')
  getParam(@Param('param') param: string) {
    return param;
  }
}
