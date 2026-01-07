import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 核心DNA信息 */
export interface Dna {
          id: number; // DNA ID
          projectId?: number; // 项目ID
          storyDna?: string; // 故事核心DNA
          protagonist: string; // 主角设定
          coreConflict: string; // 核心冲突
          storyDirection: string; // 故事走向
          emotionalTone: string; // 情感基调
  }

// 核心DNA API
export const DnaApi = {
  // 查询核心DNA分页
  getDnaPage: async (params: any) => {
    return await request.get({ url: `/novel/dna/page`, params })
  },

  // 查询核心DNA详情
  getDna: async (id: number) => {
    return await request.get({ url: `/novel/dna/get?id=` + id })
  },

  // 新增核心DNA
  createDna: async (data: Dna) => {
    return await request.post({ url: `/novel/dna/create`, data })
  },

  // 修改核心DNA
  updateDna: async (data: Dna) => {
    return await request.put({ url: `/novel/dna/update`, data })
  },

  // 删除核心DNA
  deleteDna: async (id: number) => {
    return await request.delete({ url: `/novel/dna/delete?id=` + id })
  },

  /** 批量删除核心DNA */
  deleteDnaList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/dna/delete-list?ids=${ids.join(',')}` })
  },

  // 导出核心DNA Excel
  exportDna: async (params) => {
    return await request.download({ url: `/novel/dna/export-excel`, params })
  }
}