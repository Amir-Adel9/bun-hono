import { RedisClient } from 'bun';

export const redisClient = new RedisClient(Bun.env.REDIS_URL!);

interface KV {
  get: (key: string) => Promise<string | null>;
  set: (key: string, value: string, ttl?: number) => Promise<void>;
  delete: (key: string) => Promise<void>;
}

const kv: KV = {
  set: async (key, value, ttl) => {
    await redisClient.set(key, value);
    if (ttl) {
      await redisClient.expire(key, ttl);
    }
  },
  get: async (key) => {
    return await redisClient.get(key);
  },
  delete: async (key) => {
    await redisClient.del(key);
  },
};

export { kv };
