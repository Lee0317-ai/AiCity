import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 审阅修改信息 */
export interface Review {
          id: number; // 审阅ID
          chapterId?: number; // 章节ID
          projectId?: number; // 项目ID
          type?: string; // 审阅类型：devil-魔鬼编辑，humanize-文风拟合
          originalContent: string; // 原始内容
          optimizedContent: string; // 优化后内容
          suggestions: string; // 审阅建议，JSON格式
          status?: string; // 状态：pending-待处理，resolved-已解决，ignored-已忽略
  }

// 审阅修改 API
export const ReviewApi = {
  // 查询审阅修改分页
  getReviewPage: async (params: any) => {
    return await request.get({ url: `/novel/review/page`, params })
  },

  // 查询审阅修改详情
  getReview: async (id: number) => {
    return await request.get({ url: `/novel/review/get?id=` + id })
  },

  // 新增审阅修改
  createReview: async (data: Review) => {
    return await request.post({ url: `/novel/review/create`, data })
  },

  // 修改审阅修改
  updateReview: async (data: Review) => {
    return await request.put({ url: `/novel/review/update`, data })
  },

  // 删除审阅修改
  deleteReview: async (id: number) => {
    return await request.delete({ url: `/novel/review/delete?id=` + id })
  },

  /** 批量删除审阅修改 */
  deleteReviewList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/review/delete-list?ids=${ids.join(',')}` })
  },

  // 导出审阅修改 Excel
  exportReview: async (params) => {
    return await request.download({ url: `/novel/review/export-excel`, params })
  }
}