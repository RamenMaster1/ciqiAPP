import { Redis } from "ioredis";

// 创建一个空的Redis客户端实现，避免连接错误
class MockRedis {
  async get(key: string) {
    return null;
  }
  
  async set(key: string, value: string) {
    return "OK";
  }
  
  async setex(key: string, expiry: number, value: string) {
    return "OK";
  }
  
  async del(key: string) {
    return 0;
  }
  
  on() {
    // 空实现
  }
}

// 如果没有提供REDIS环境变量，则使用MockRedis
export const client = process.env.REDIS ? 
  new Redis(process.env.REDIS) : 
  new MockRedis() as unknown as Redis;

if (process.env.REDIS) {
  client.on("connect", () => {
    console.log("Redis client successfully connected");
  });

  client.on("error", (error) => {
    console.error("Redis client encountered an error:", error);
  });
}