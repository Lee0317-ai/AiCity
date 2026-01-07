import request from '@/config/axios'

/** 小说项目信息 */
export interface Project {
  id: number; // 项目ID
  name: string; // 项目名称
  title: string; // 小说书名
  logline: string; // 一句话爆梗
  genre: string; // 小说类型
  subGenre?: string; // 小说子类型
  description?: string; // 小说简介
  narrativePerspective?: string; // 叙事视角
  targetWords?: number; // 目标字数
  currentWords?: number; // 当前字数
  status: number; // 状态：1-进行中，2-已完成，3-暂停，4-已发布
  currentChapter?: number; // 当前章节数
  totalChapters?: number; // 总章节数
  progress?: number; // 创作进度（0-100）
  lastChapterTime?: string; // 最后创作时间
  dnaStatus?: number; // 核心DNA状态：0-未创建，1-已创建，2-已完善
  characterStatus?: number; // 角色库状态：0-未创建，1-已创建，2-已完善
  worldStatus?: number; // 世界观状态：0-未创建，1-已创建，2-已完善
  plotStatus?: number; // 情节架构状态：0-未创建，1-已创建，2-已完善
  blueprintStatus?: number; // 章节蓝图状态：0-未创建，1-已创建，2-已完善
  aiModel?: string; // 使用的AI模型
  writingStyle?: string; // 创作风格
  contentRating?: string; // 内容分级
  publishPlatform?: string; // 发布平台
  publishUrl?: string; // 发布链接
  startTime?: string; // 开始创作时间
  estimatedEndTime?: string; // 预计完成时间
  actualEndTime?: string; // 实际完成时间
  updateTime?: string; // 更新时间
}

// 小说项目 API
export const ProjectApi = {
  // 查询小说项目分页
  getProjectPage: async (params: any) => {
    return await request.get({ url: `/novel/project/page`, params })
  },

  // 查询小说项目详情
  getProject: async (id: number) => {
    return await request.get({ url: `/novel/project/get?id=` + id })
  },

  // 新增小说项目
  createProject: async (data: Project) => {
    return await request.post({ url: `/novel/project/create`, data })
  },

  // 修改小说项目
  updateProject: async (data: Project) => {
    return await request.put({ url: `/novel/project/update`, data })
  },

  // 删除小说项目
  deleteProject: async (id: number) => {
    return await request.delete({ url: `/novel/project/delete?id=` + id })
  },

  /** 批量删除小说项目 */
  deleteProjectList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/project/delete-list?ids=${ids.join(',')}` })
  },

  // 导出小说项目 Excel
  exportProject: async (params) => {
    return await request.download({ url: `/novel/project/export-excel`, params })
  }
}
