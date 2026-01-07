import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 角色状态信息 */
export interface CharacterStatus {
          id: number; // 角色状态ID
          characterId?: number; // 角色ID
          projectId?: number; // 项目ID
          currentStatus: string; // 当前状态
          statusHistory: string; // 状态历史，JSON格式
          chapterNumber?: number; // 章节编号
          location: string; // 当前位置
          emotionalState: string; // 情绪状态
          relationships: string; // 当前关系状态，JSON格式
  }

// 角色状态 API
export const CharacterStatusApi = {
  // 查询角色状态分页
  getCharacterStatusPage: async (params: any) => {
    return await request.get({ url: `/novel/character-status/page`, params })
  },

  // 查询角色状态详情
  getCharacterStatus: async (id: number) => {
    return await request.get({ url: `/novel/character-status/get?id=` + id })
  },

  // 新增角色状态
  createCharacterStatus: async (data: CharacterStatus) => {
    return await request.post({ url: `/novel/character-status/create`, data })
  },

  // 修改角色状态
  updateCharacterStatus: async (data: CharacterStatus) => {
    return await request.put({ url: `/novel/character-status/update`, data })
  },

  // 删除角色状态
  deleteCharacterStatus: async (id: number) => {
    return await request.delete({ url: `/novel/character-status/delete?id=` + id })
  },

  /** 批量删除角色状态 */
  deleteCharacterStatusList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/character-status/delete-list?ids=${ids.join(',')}` })
  },

  // 导出角色状态 Excel
  exportCharacterStatus: async (params) => {
    return await request.download({ url: `/novel/character-status/export-excel`, params })
  }
}