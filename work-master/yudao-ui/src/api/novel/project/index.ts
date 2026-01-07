import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 小说项目信息 */
export interface Project {
          id: number; // 项目ID
          name?: string; // 项目名称
          title: string; // 小说书名
          logline: string; // 一句话爆梗
          genre?: string; // 小说类型
          status?: number; // 状态：1-进行中，2-已完成，3-暂停
          targetWords?: number; // 目标字数
          currentWords?: number; // 当前字数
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