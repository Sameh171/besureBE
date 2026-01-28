import { Controller, Post, Res } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { Response } from 'express';

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post('deploy')
  async deploy(@Res() res: Response) {
    console.log('Received webhook from GitHub!');
    await this.webhookService.runDeployScript();
    res.status(200).send('Deployment started!');
  }
}
