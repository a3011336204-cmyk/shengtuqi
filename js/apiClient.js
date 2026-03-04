// API客户端 - 处理与Nano Banana Pro API的交互

// 获取API密钥
function getApiKey() {
  return localStorage.getItem(CONFIG.STORAGE_KEYS.API_KEY);
}

// 设置API密钥
function setApiKey(apiKey) {
  localStorage.setItem(CONFIG.STORAGE_KEYS.API_KEY, apiKey);
}

// 创建生成任务
async function createTask(prompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('请先设置API密钥');
  }

  const requestBody = {
    model: "nano-banana-pro",
    input: {
      prompt: prompt,
      image_input: [],
      aspect_ratio: CONFIG.IMAGE_PARAMS.aspect_ratio,
      resolution: CONFIG.IMAGE_PARAMS.resolution,
      output_format: CONFIG.IMAGE_PARAMS.output_format
    }
  };

  try {
    const response = await fetch(`${CONFIG.API_ENDPOINT}/createTask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(getErrorMessage(response.status, data));
    }

    if (data.code !== 200) {
      throw new Error(data.msg || '创建任务失败');
    }

    return data.data.taskId;
  } catch (error) {
    if (error.message) {
      throw error;
    }
    throw new Error('网络连接失败，请检查网络');
  }
}

// 查询任务状态
async function checkTaskStatus(taskId) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('请先设置API密钥');
  }

  try {
    const response = await fetch(`${CONFIG.API_ENDPOINT}/recordInfo?taskId=${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(getErrorMessage(response.status, data));
    }

    if (data.code !== 200) {
      throw new Error(data.msg || '查询任务失败');
    }

    return data.data;
  } catch (error) {
    if (error.message) {
      throw error;
    }
    throw new Error('网络连接失败，请检查网络');
  }
}

// 轮询任务状态直到完成
async function pollTaskStatus(taskId, onProgress) {
  let interval = CONFIG.POLLING_INITIAL_INTERVAL;
  let attempts = 0;

  while (attempts < CONFIG.POLLING_MAX_ATTEMPTS) {
    try {
      const result = await checkTaskStatus(taskId);

      // 通知进度
      if (onProgress) {
        onProgress(attempts, CONFIG.POLLING_MAX_ATTEMPTS, result.state);
      }

      if (result.state === 'success') {
        const resultJson = JSON.parse(result.resultJson);
        return resultJson.resultUrls[0];
      }

      if (result.state === 'fail') {
        throw new Error(result.failMsg || '生成失败');
      }

      // 等待后继续轮询
      await sleep(interval);
      interval = Math.min(
        interval * CONFIG.POLLING_BACKOFF_MULTIPLIER,
        CONFIG.POLLING_MAX_INTERVAL
      );
      attempts++;
    } catch (error) {
      throw error;
    }
  }

  throw new Error('生成超时，请重试');
}

// 辅助函数：延迟
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 根据HTTP状态码获取错误信息
function getErrorMessage(statusCode, data) {
  switch (statusCode) {
    case 401:
      return 'API密钥无效，请检查';
    case 402:
      return '账户余额不足';
    case 404:
      return '资源不存在';
    case 422:
      return '参数验证失败';
    case 429:
      return '请求过于频繁，请稍后再试';
    case 500:
      return '服务器错误，请稍后重试';
    default:
      return data.msg || `请求失败 (${statusCode})`;
  }
}
