// 配置文件
const CONFIG = {
  API_ENDPOINT: 'https://api.kie.ai/api/v1/jobs',
  POLLING_INITIAL_INTERVAL: 2000,  // 2秒
  POLLING_MAX_INTERVAL: 10000,     // 10秒
  POLLING_MAX_ATTEMPTS: 60,        // 最多60次
  POLLING_BACKOFF_MULTIPLIER: 1.2, // 指数增长系数

  IMAGE_PARAMS: {
    aspect_ratio: "3:4",
    resolution: "4K",
    output_format: "png"
  },

  STORAGE_KEYS: {
    API_KEY: 'nanoBananaApiKey'
  }
};
