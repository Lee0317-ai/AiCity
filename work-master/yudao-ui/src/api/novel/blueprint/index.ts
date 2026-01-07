import request from '@/config/axios'

/** 章节蓝图信息 */
export interface Blueprint {
          id: number; // 蓝图ID
          projectId?: number; // 项目ID
          chapterNumber?: number; // 章节编号
          title?: string; // 章节标题
          coreFunction: string; // 核心作用
          rhythmIndex: string; // 节奏指标，JSON格式
          plotPoints: string; // 情节要点，JSON格式
          characterIds: string; // 涉及角色ID，逗号分隔
          sceneSettings: string; // 场景设置，JSON格式
          foreshadowing: string; // 埋设伏笔，JSON格式
  }

// 章节蓝图 API
export const BlueprintApi = {
  // 查询章节蓝图分页
  getBlueprintPage: async (params: any) => {
    return await request.get({ url: `/novel/blueprint/page`, params })
  },

  // 查询章节蓝图详情
  getBlueprint: async (id: number) => {
    return await request.get({ url: `/novel/blueprint/get?id=` + id })
  },

  // 新增章节蓝图
  createBlueprint: async (data: Blueprint) => {
    return await request.post({ url: `/novel/blueprint/create`, data })
  },

  // 修改章节蓝图
  updateBlueprint: async (data: Blueprint) => {
    return await request.put({ url: `/novel/blueprint/update`, data })
  },

  // 删除章节蓝图
  deleteBlueprint: async (id: number) => {
    return await request.delete({ url: `/novel/blueprint/delete?id=` + id })
  },

  /** 批量删除章节蓝图 */
  deleteBlueprintList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/blueprint/delete-list?ids=${ids.join(',')}` })
  },

  // 导出章节蓝图 Excel
  exportBlueprint: async (params) => {
    return await request.download({ url: `/novel/blueprint/export-excel`, params })
  }
}
