// 主应用控制器
const appState = {
  currentStep: 1,
  theme: '',
  title: '',
  vocabulary: null,
  taskId: null,
  resultImageUrl: null,
  apiKey: null
};

// 初始化应用
function initApp() {
  // 检查API密钥
  appState.apiKey = getApiKey();
  if (!appState.apiKey) {
    showApiKeyModal();
  }

  // 绑定事件
  bindEvents();

  // 显示第一步
  showStep(1);
}

// 绑定事件
function bindEvents() {
  // 步骤1：主题输入
  document.getElementById('nextStep1').addEventListener('click', handleStep1Next);

  // 步骤2：标题输入
  document.getElementById('prevStep2').addEventListener('click', () => showStep(1));
  document.getElementById('nextStep2').addEventListener('click', handleStep2Next);

  // 步骤3：词汇编辑
  document.getElementById('prevStep3').addEventListener('click', () => showStep(2));
  document.getElementById('generateBtn').addEventListener('click', handleGenerate);

  // 步骤4：结果
  document.getElementById('downloadBtn').addEventListener('click', handleDownload);
  document.getElementById('restartBtn').addEventListener('click', handleRestart);
  document.getElementById('retryBtn').addEventListener('click', handleGenerate);
  document.getElementById('viewHistoryBtn').addEventListener('click', showHistoryModal);

  // API密钥设置
  document.getElementById('settingsBtn').addEventListener('click', showApiKeyModal);
  document.getElementById('saveApiKey').addEventListener('click', handleSaveApiKey);
  document.getElementById('closeModal').addEventListener('click', hideApiKeyModal);

  // 历史记录
  document.getElementById('historyBtn').addEventListener('click', showHistoryModal);
  document.getElementById('closeHistoryModal').addEventListener('click', hideHistoryModal);

  // 主题示例点击
  document.querySelectorAll('.theme-example').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.getElementById('themeInput').value = e.target.textContent;
    });
  });
}

// 显示指定步骤
function showStep(step) {
  appState.currentStep = step;

  // 隐藏所有步骤
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`step${i}`).classList.remove('active');
  }

  // 显示当前步骤
  document.getElementById(`step${step}`).classList.add('active');

  // 更新进度指示器
  updateProgressIndicator(step);
}

// 更新进度指示器
function updateProgressIndicator(step) {
  document.querySelectorAll('.progress-step').forEach((el, index) => {
    if (index + 1 < step) {
      el.classList.add('completed');
      el.classList.remove('active');
    } else if (index + 1 === step) {
      el.classList.add('active');
      el.classList.remove('completed');
    } else {
      el.classList.remove('active', 'completed');
    }
  });
}

// 步骤1：处理主题输入
function handleStep1Next() {
  const theme = document.getElementById('themeInput').value.trim();

  if (!theme) {
    showError('请输入主题');
    return;
  }

  if (theme.length < 2 || theme.length > 20) {
    showError('主题长度应在2-20个字符之间');
    return;
  }

  appState.theme = theme;
  showStep(2);
}

// 步骤2：处理标题输入
function handleStep2Next() {
  let title = document.getElementById('titleInput').value.trim();

  if (!title) {
    showError('请输入标题');
    return;
  }

  // 自动添加《》符号
  if (!title.startsWith('《')) {
    title = '《' + title;
  }
  if (!title.endsWith('》')) {
    title = title + '》';
  }

  appState.title = title;

  // 加载词汇
  loadVocabulary();

  showStep(3);
}

// 加载词汇
function loadVocabulary() {
  const vocabObj = getVocabularyByTheme(appState.theme);

  if (vocabObj) {
    appState.vocabulary = vocabObj;
  } else {
    // 如果没有预定义词汇，创建空模板
    appState.vocabulary = {
      core: [],
      items: [],
      environment: []
    };
  }

  // 显示词汇
  displayVocabulary();
}

// 显示词汇
function displayVocabulary() {
  const coreList = document.getElementById('coreList');
  const itemsList = document.getElementById('itemsList');
  const envList = document.getElementById('envList');

  coreList.innerHTML = renderVocabularyList(appState.vocabulary.core, 'core');
  itemsList.innerHTML = renderVocabularyList(appState.vocabulary.items, 'items');
  envList.innerHTML = renderVocabularyList(appState.vocabulary.environment, 'environment');

  // 如果没有预定义词汇，显示提示
  if (appState.vocabulary.core.length === 0 &&
      appState.vocabulary.items.length === 0 &&
      appState.vocabulary.environment.length === 0) {
    document.getElementById('vocabHint').style.display = 'block';
  } else {
    document.getElementById('vocabHint').style.display = 'none';
  }
}

// 渲染词汇列表
function renderVocabularyList(words, category) {
  if (words.length === 0) {
    return '<p class="empty-hint">暂无词汇，请点击下方添加</p>';
  }

  return words.map((word, index) => `
    <div class="vocab-item">
      <span class="vocab-text">${word}</span>
      <button class="btn-small btn-danger" onclick="removeVocab('${category}', ${index})">删除</button>
    </div>
  `).join('');
}

// 删除词汇
function removeVocab(category, index) {
  appState.vocabulary[category].splice(index, 1);
  displayVocabulary();
}

// 添加词汇
function addVocab(category) {
  const input = prompt('请输入词汇（格式：pīn yīn 汉字）');
  if (input && input.trim()) {
    appState.vocabulary[category].push(input.trim());
    displayVocabulary();
  }
}

// 处理生成
async function handleGenerate() {
  // 验证词汇数量
  const totalWords = appState.vocabulary.core.length +
                     appState.vocabulary.items.length +
                     appState.vocabulary.environment.length;

  if (totalWords < 10) {
    showError('词汇数量至少需要10个');
    return;
  }

  if (totalWords > 25) {
    showError('词汇数量不能超过25个');
    return;
  }

  // 显示步骤4加载状态
  showStep(4);
  showLoading();

  try {
    // 生成提示词
    const prompt = generatePrompt(appState.theme, appState.title, appState.vocabulary);

    // 创建任务
    const taskId = await createTask(prompt);
    appState.taskId = taskId;

    // 轮询任务状态
    const imageUrl = await pollTaskStatus(taskId, updateProgress);
    appState.resultImageUrl = imageUrl;

    // 显示结果
    showResult(imageUrl);
  } catch (error) {
    showGenerateError(error.message);
  }
}

// 显示加载状态
function showLoading() {
  document.getElementById('loadingState').style.display = 'block';
  document.getElementById('successState').style.display = 'none';
  document.getElementById('errorState').style.display = 'none';
}

// 更新进度
function updateProgress(attempts, maxAttempts, state) {
  const progress = Math.min((attempts / maxAttempts) * 100, 95);
  document.getElementById('progressBar').style.width = progress + '%';
  document.getElementById('progressText').textContent = `生成中... (${state})`;
}

// 显示结果
function showResult(imageUrl) {
  document.getElementById('loadingState').style.display = 'none';
  document.getElementById('successState').style.display = 'block';
  document.getElementById('errorState').style.display = 'none';

  document.getElementById('resultImage').src = imageUrl;
  document.getElementById('progressBar').style.width = '100%';

  // 保存到历史记录
  saveToHistory(imageUrl, appState.theme, appState.title);
}

// 显示生成错误
function showGenerateError(message) {
  document.getElementById('loadingState').style.display = 'none';
  document.getElementById('successState').style.display = 'none';
  document.getElementById('errorState').style.display = 'block';

  document.getElementById('errorMessage').textContent = message;
}

// 处理下载
function handleDownload() {
  if (!appState.resultImageUrl) return;

  const link = document.createElement('a');
  link.href = appState.resultImageUrl;
  link.download = `${appState.theme}_识字小报.png`;
  link.click();
}

// 处理重新开始
function handleRestart() {
  appState.currentStep = 1;
  appState.theme = '';
  appState.title = '';
  appState.vocabulary = null;
  appState.taskId = null;
  appState.resultImageUrl = null;

  document.getElementById('themeInput').value = '';
  document.getElementById('titleInput').value = '';

  showStep(1);
}

// 显示API密钥模态框
function showApiKeyModal() {
  const modal = document.getElementById('apiKeyModal');
  const input = document.getElementById('apiKeyInput');
  input.value = getApiKey() || '';
  modal.style.display = 'flex';
}

// 隐藏API密钥模态框
function hideApiKeyModal() {
  document.getElementById('apiKeyModal').style.display = 'none';
}

// 保存API密钥
function handleSaveApiKey() {
  const apiKey = document.getElementById('apiKeyInput').value.trim();

  if (!apiKey) {
    showError('请输入API密钥');
    return;
  }

  setApiKey(apiKey);
  appState.apiKey = apiKey;
  hideApiKeyModal();
  showSuccess('API密钥已保存');
}

// 显示错误提示
function showError(message) {
  alert('错误: ' + message);
}

// 显示成功提示
function showSuccess(message) {
  alert(message);
}

// 历史记录管理
const HISTORY_KEY = 'posterHistory';

// 保存到历史记录
function saveToHistory(imageUrl, theme, title) {
  const history = getHistory();
  const newItem = {
    id: Date.now(),
    imageUrl: imageUrl,
    theme: theme,
    title: title,
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleString('zh-CN')
  };

  history.unshift(newItem); // 添加到开头

  // 限制历史记录数量为50条
  if (history.length > 50) {
    history.pop();
  }

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// 获取历史记录
function getHistory() {
  const historyStr = localStorage.getItem(HISTORY_KEY);
  return historyStr ? JSON.parse(historyStr) : [];
}

// 删除历史记录项
function deleteHistoryItem(id) {
  const history = getHistory();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  displayHistory(); // 刷新显示
}

// 清空所有历史记录
function clearAllHistory() {
  if (confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
    localStorage.removeItem(HISTORY_KEY);
    displayHistory();
    showSuccess('历史记录已清空');
  }
}

// 显示历史记录模态框
function showHistoryModal() {
  const modal = document.getElementById('historyModal');
  modal.style.display = 'flex';
  displayHistory();
}

// 隐藏历史记录模态框
function hideHistoryModal() {
  document.getElementById('historyModal').style.display = 'none';
}

// 显示历史记录
function displayHistory() {
  const history = getHistory();
  const container = document.getElementById('historyList');

  if (history.length === 0) {
    container.innerHTML = '<p class="empty-history">暂无历史记录</p>';
    return;
  }

  container.innerHTML = history.map(item => `
    <div class="history-item">
      <img src="${item.imageUrl}" alt="${item.theme}" class="history-thumbnail">
      <div class="history-info">
        <h4>${item.title}</h4>
        <p class="history-theme">主题：${item.theme}</p>
        <p class="history-date">${item.date}</p>
      </div>
      <div class="history-actions">
        <button class="btn-small btn-primary" onclick="downloadHistoryItem('${item.imageUrl}', '${item.theme}')">下载</button>
        <button class="btn-small btn-danger" onclick="deleteHistoryItem(${item.id})">删除</button>
      </div>
    </div>
  `).join('');
}

// 下载历史记录项
function downloadHistoryItem(imageUrl, theme) {
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = `${theme}_识字小报.png`;
  link.click();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initApp);
