import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 世界观信息 */
export interface World {
          id: number; // 世界观ID
          projectId?: number; // 项目ID
          name?: string; // 世界观名称
          physicalRules: string; // 物理/法则维度
          socialStructure: string; // 社会/权力维度
          visualSymbols: string; // 表象/符号维度
          abnormalAnchors: string; // 异常锚点
          resourceAllocation: string; // 资源分配逻辑
          absoluteTaboo: string; // 绝对禁忌
  }

// 世界观 API
export const WorldApi = {
  // 查询世界观分页
  getWorldPage: async (params: any) => {
    return await request.get({ url: `/novel/world/page`, params })
  },

  // 查询世界观详情
  getWorld: async (id: number) => {
    return await request.get({ url: `/novel/world/get?id=` + id })
  },

  // 新增世界观
  createWorld: async (data: World) => {
    return await request.post({ url: `/novel/world/create`, data })
  },

  // 修改世界观
  updateWorld: async (data: World) => {
    return await request.put({ url: `/novel/world/update`, data })
  },

  // 删除世界观
  deleteWorld: async (id: number) => {
    return await request.delete({ url: `/novel/world/delete?id=` + id })
  },

  /** 批量删除世界观 */
  deleteWorldList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/world/delete-list?ids=${ids.join(',')}` })
  },

  // 导出世界观 Excel
  exportWorld: async (params) => {
    return await request.download({ url: `/novel/world/export-excel`, params })
  }
}