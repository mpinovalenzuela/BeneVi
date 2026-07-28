import { Injectable, Logger } from '@nestjs/common';

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);
  private readonly memoryStore = new Map<string, CacheEntry<any>>();

  /**
   * Obtener un valor del cache
   */
  async get<T>(key: string): Promise<T | null> {
    const entry = this.memoryStore.get(key);
    if (!entry) {
      return null;
    }

    if (Date.now() > entry.expiresAt) {
      this.memoryStore.delete(key);
      return null;
    }

    this.logger.log(`[Cache HIT] Key: ${key}`);
    return entry.value as T;
  }

  /**
   * Guardar un valor en el cache con un TTL (segundos) por defecto 300s (5 min)
   */
  async set<T>(key: string, value: T, ttlSeconds = 300): Promise<void> {
    const expiresAt = Date.now() + ttlSeconds * 1000;
    this.memoryStore.set(key, { value, expiresAt });
    this.logger.log(`[Cache SET] Key: ${key} (TTL: ${ttlSeconds}s)`);
  }

  /**
   * Eliminar una clave específica
   */
  async del(key: string): Promise<void> {
    this.memoryStore.delete(key);
    this.logger.log(`[Cache DEL] Key: ${key}`);
  }

  /**
   * Invalidar todas las claves que comiencen con cierto prefijo
   */
  async invalidatePattern(prefix: string): Promise<void> {
    let count = 0;
    for (const key of this.memoryStore.keys()) {
      if (key.startsWith(prefix)) {
        this.memoryStore.delete(key);
        count++;
      }
    }
    this.logger.log(`[Cache INVALIDATE] Invalidadas ${count} claves con prefijo '${prefix}'`);
  }
}
