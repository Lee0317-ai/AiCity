import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 全局摘要信息 */
export interface GlobalSummary {
          id: number; // 全局摘要ID
          projectId?: number; // 项目ID
          content?: string; // 摘要内容
          currentChapter?: number; // 当前章节
          storyProgress?: number; // 故事进度（百分比）
          corePlotlines: string; // 核心情节线，JSON格式
          characterArcs: string; // 角色弧线，JSON格式
          unresolvedConflicts: string; // 未解决冲突，JSON格式
  }

// 全局摘要 API
export const GlobalSummaryApi = {
  // 查询全局摘要分页
  getGlobalSummaryPage: async (params: any) => {
    return await request.get({ url: `/novel/global-summary/page`, params })
  },

  // 查询全局摘要详情
  getGlobalSummary: async (id: number) => {
    return await request.get({ url: `/novel/global-summary/get?id=` + id })
  },

  // 新增全局摘要
  createGlobalSummary: async (data: GlobalSummary) => {
    return await request.post({ url: `/novel/global-summary/create`, data })
  },

  // 修改全局摘要
  updateGlobalSummary: async (data: GlobalSummary) => {
    return await request.put({ url: `/novel/global-summary/update`, data })
  },

  // 删除全局摘要
  deleteGlobalSummary: async (id: number) => {
    return await request.delete({ url: `/novel/global-summary/delete?id=` + id })
  },

  /** 批量删除全局摘要 */
  deleteGlobalSummaryList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/global-summary/delete-list?ids=${ids.join(',')}` })
  },

  // 导出全局摘要 Excel
  exportGlobalSummary: async (params) => {
    return await request.download({ url: `/novel/global-summary/export-excel`, params })
  }
}