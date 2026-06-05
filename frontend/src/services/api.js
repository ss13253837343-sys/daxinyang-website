const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// 通用请求函数
async function request(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API 请求失败:', error);
    throw error;
  }
}

// API 方法
export const api = {
  // 健康检查
  healthCheck: () => request('/health'),

  // 获取所有留言
  getMessages: () => request('/messages'),

  // 获取单个留言
  getMessage: (id) => request(`/messages/${id}`),

  // 提交新留言
  createMessage: (messageData) => request('/messages', {
    method: 'POST',
    body: JSON.stringify(messageData),
  }),
};

export default api;
