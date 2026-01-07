import request from '@/config/axios'

// AI创意生成请求参数
interface IdeaGenerationRequest {
  conversationHistory: any[] // 对话历史
  selectedTheme: any // 选中的主题
  selectedGenre: any // 选中的类型
  requestType: string // 请求类型：generate-logline, generate-themes, generate-full-dna
  coreDNA?: any // 核心DNA数据
  keywords?: string // 关键词
}

// AI创意生成响应
interface IdeaGenerationResponse {
  success: boolean // 是否成功
  data: any // 生成的数据
  message?: string // 消息
}

// AI创意生成 API
export const IdeaGenerationApi = {
  // 生成主题
  generateThemes: async (data: IdeaGenerationRequest) => {
    return await request.post<IdeaGenerationResponse>({ 
      url: `/ai/novel/generate-themes`, 
      data 
    })
  },

  // 生成一句话梗概
  generateLogline: async (data: IdeaGenerationRequest) => {
    return await request.post<IdeaGenerationResponse>({ 
      url: `/ai/novel/generate-logline`, 
      data 
    })
  },

  // 生成完整核心DNA
  generateFullDNA: async (data: IdeaGenerationRequest) => {
    return await request.post<IdeaGenerationResponse>({ 
      url: `/ai/novel/generate-full-dna`, 
      data 
    })
  },

  // 处理AI对话
  handleConversation: async (data: IdeaGenerationRequest) => {
    return await request.post<IdeaGenerationResponse>({ 
      url: `/ai/novel/handle-conversation`, 
      data 
    })
  }
}

// Coze API配置
export const CozeConfig = {
  apiKey: process.env.VUE_APP_COZE_API_KEY || '',
  baseUrl: 'https://api.coze.cn'
}

// AI模型枚举
export const AIModelEnum = {
  COZE: 'coze',
  DEEPSEEK: 'deepseek',
  QIANWEN: 'qianwen'
}
