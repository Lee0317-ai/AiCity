package cn.iocoder.yudao.module.novel.service.plot;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.plot.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.plot.PlotDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 情节架构 Service 接口
 *
 * @author Lee
 */
public interface PlotService {

    /**
     * 创建情节架构
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createPlot(@Valid PlotSaveReqVO createReqVO);

    /**
     * 更新情节架构
     *
     * @param updateReqVO 更新信息
     */
    void updatePlot(@Valid PlotSaveReqVO updateReqVO);

    /**
     * 删除情节架构
     *
     * @param id 编号
     */
    void deletePlot(Long id);

    /**
    * 批量删除情节架构
    *
    * @param ids 编号
    */
    void deletePlotListByIds(List<Long> ids);

    /**
     * 获得情节架构
     *
     * @param id 编号
     * @return 情节架构
     */
    PlotDO getPlot(Long id);

    /**
     * 获得情节架构分页
     *
     * @param pageReqVO 分页查询
     * @return 情节架构分页
     */
    PageResult<PlotDO> getPlotPage(PlotPageReqVO pageReqVO);

}