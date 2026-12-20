import { PrismaClient } from '@prisma/client';
import { Logger } from '../../application/ports/logger.interface';
import { HealthRepository } from '../../domain/repositories/health-repository.interface';

export class PrismaHealthRepository implements HealthRepository {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly logger: Logger,
  ) {}

  async ping(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      this.logger.error('Database health check failed', error);
      return false;
    }
  }
}
