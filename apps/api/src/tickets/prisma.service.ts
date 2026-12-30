import 'dotenv/config';
import { Injectable, type OnModuleDestroy } from '@nestjs/common';
import { createPrismaClient } from '@nexdesk/database';

@Injectable()
export class PrismaService implements OnModuleDestroy {
  readonly client: ReturnType<typeof createPrismaClient> = createPrismaClient(readDatabaseUrl());

  async onModuleDestroy() {
    await this.client.$disconnect();
  }
}

function readDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL belum diisi di apps/api/.env');
  return url;
}