import { Injectable } from '@nestjs/common';
import { exec } from 'child_process';

@Injectable()
export class WebhookService {
  runDeployScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      exec('/home/ubuntu/app/deploy.sh', (err, stdout, stderr) => {
        if (err) {
          console.error(`Error: ${err}`);
          reject(err);
          return;
        }
        console.log(stdout);
        console.error(stderr);
        resolve();
      });
    });
  }
}
 