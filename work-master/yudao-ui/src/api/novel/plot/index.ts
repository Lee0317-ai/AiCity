import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 情节架构信息 */
export interface Plot {
          id: number; // 情节架构ID
          projectId?: number; // 项目ID
          title?: string; // 标题
          structureType: string; // 结构类型：three_act-三幕式，hero_journey-英雄之旅等
          content: string; // 情节内容
          plotPoints: string; // 关键情节点，JSON格式
          emotionalCurve: string; // 情感曲线，JSON格式
  }

// 情节架构 API
export const PlotApi = {
  // 查询情节架构分页
  getPlotPage: async (params: any) => {
    return await request.get({ url: `/novel/plot/page`, params })
  },

  // 查询情节架构详情
  getPlot: async (id: number) => {
    return await request.get({ url: `/novel/plot/get?id=` + id })
  },

  // 新增情节架构
  createPlot: async (data: Plot) => {
    return await request.post({ url: `/novel/plot/create`, data })
  },

  // 修改情节架构
  updatePlot: async (data: Plot) => {
    return await request.put({ url: `/novel/plot/update`, data })
  },

  // 删除情节架构
  deletePlot: async (id: number) => {
    return await request.delete({ url: `/novel/plot/delete?id=` + id })
  },

  /** 批量删除情节架构 */
  deletePlotList: async (ids: number[]) => {
    return await request.delete({ url: `/novel/plot/delete-list?ids=${ids.join(',')}` })
  },

  // 导出情节架构 Excel
  exportPlot: async (params) => {
    return await request.download({ url: `/novel/plot/export-excel`, params })
  }
}