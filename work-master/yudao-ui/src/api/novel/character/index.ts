import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 角色动力学信息 */
export interface Character {
          id: number; // 角色ID
          projectId?: number; // 项目ID
          name?: string; // 角色名称
          type: string; // 角色类型
          description: string; // 角色描述
          background: string; // 角色背景
          personality: string; // 性格特征
          appearance: string; // 外貌特征
          relationships: string; // 角色关系，JSON格式
          dynamicsTriangle: string; // 动力学三角：表面追求、深层渴望、灵魂需求
          coreConflict: string; // 核心冲突网
  }

// 角色动力学 API
export const CharacterApi = {
  // 查询角色动力学分页
  getCharacterPage: async (params: any) => {
    return await request.get({ url: `/novel/character/page`, params })
  },

  // 查询角色动力学详情
  getCharacter: async (id: number) => {
    return await request.get({ url: `/novel/character/get?id=` + id })
  },

  // 新增角色动力学
  createCharacter: async (data: Character) => {
    return await request.post({ url: `/novel/character/create`, data })
  },

  // 修改角色动力学
  updateCharacter: async (data: Character) => {
    return await request.put({ url: `/novel/character/update`, data })
  },

  // 删除角色动力学
  deleteCharacter: async (id: number) => {
    return await request.delete({ url: `/novel/character/delete?id=` + id })
  },

  /** 批量删除角色动力学 */
  deleteCharacterList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/character/delete-list?ids=${ids.join(',')}` })
  },

  // 导出角色动力学 Excel
  exportCharacter: async (params) => {
    return await request.download({ url: `/novel/character/export-excel`, params })
  }
}