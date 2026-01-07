import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 章节摘要信息 */
export interface Summary {
          id: number; // 摘要ID
          chapterId?: number; // 章节ID
          projectId?: number; // 项目ID
          content?: string; // 摘要内容
          keywords: string; // 关键词，逗号分隔
          coreEvents: string; // 核心事件，JSON格式
          characterChanges: string; // 角色变化，JSON格式
  }

// 章节摘要 API
export const SummaryApi = {
  // 查询章节摘要分页
  getSummaryPage: async (params: any) => {
    return await request.get({ url: `/novel/summary/page`, params })
  },

  // 查询章节摘要详情
  getSummary: async (id: number) => {
    return await request.get({ url: `/novel/summary/get?id=` + id })
  },

  // 新增章节摘要
  createSummary: async (data: Summary) => {
    return await request.post({ url: `/novel/summary/create`, data })
  },

  // 修改章节摘要
  updateSummary: async (data: Summary) => {
    return await request.put({ url: `/novel/summary/update`, data })
  },

  // 删除章节摘要
  deleteSummary: async (id: number) => {
    return await request.delete({ url: `/novel/summary/delete?id=` + id })
  },

  /** 批量删除章节摘要 */
  deleteSummaryList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/summary/delete-list?ids=${ids.join(',')}` })
  },

  // 导出章节摘要 Excel
  exportSummary: async (params) => {
    return await request.download({ url: `/novel/summary/export-excel`, params })
  }
}