import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 章节信息 */
export interface Chapter {
          id: number; // 章节ID
          projectId?: number; // 项目ID
          blueprintId: number; // 关联蓝图ID
          chapterNumber?: number; // 章节编号
          title?: string; // 章节标题
          content: string; // 章节内容
          wordCount?: number; // 章节字数
          aiGenerated?: number; // 是否AI生成：1-是，0-否
          status?: number; // 状态：1-草稿，2-已发布
  }

// 章节 API
export const ChapterApi = {
  // 查询章节分页
  getChapterPage: async (params: any) => {
    return await request.get({ url: `/novel/chapter/page`, params })
  },

  // 查询章节详情
  getChapter: async (id: number) => {
    return await request.get({ url: `/novel/chapter/get?id=` + id })
  },

  // 新增章节
  createChapter: async (data: Chapter) => {
    return await request.post({ url: `/novel/chapter/create`, data })
  },

  // 修改章节
  updateChapter: async (data: Chapter) => {
    return await request.put({ url: `/novel/chapter/update`, data })
  },

  // 删除章节
  deleteChapter: async (id: number) => {
    return await request.delete({ url: `/novel/chapter/delete?id=` + id })
  },

  /** 批量删除章节 */
  deleteChapterList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/chapter/delete-list?ids=${ids.join(',')}` })
  },

  // 导出章节 Excel
  exportChapter: async (params) => {
    return await request.download({ url: `/novel/chapter/export-excel`, params })
  }
}