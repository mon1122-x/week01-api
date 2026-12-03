import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module.js';

let cachedApp: any;

async function getApp() {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule);
    await app.init();
    cachedApp = app.getHttpAdapter().getInstance();
  }
  return cachedApp;
}

export default async function handler(req: any, res: any) {
  const server = await getApp();
  return server(req, res);
}