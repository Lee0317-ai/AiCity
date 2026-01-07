package cn.iocoder.yudao.module.novel.service.plot;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.plot.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.plot.PlotDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.plot.PlotMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 情节架构 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class PlotServiceImpl implements PlotService {

    @Resource
    private PlotMapper plotMapper;

    @Override
    public Long createPlot(PlotSaveReqVO createReqVO) {
        // 插入
        PlotDO plot = BeanUtils.toBean(createReqVO, PlotDO.class);
        plotMapper.insert(plot);

        // 返回
        return plot.getId();
    }

    @Override
    public void updatePlot(PlotSaveReqVO updateReqVO) {
        // 校验存在
        validatePlotExists(updateReqVO.getId());
        // 更新
        PlotDO updateObj = BeanUtils.toBean(updateReqVO, PlotDO.class);
        plotMapper.updateById(updateObj);
    }

    @Override
    public void deletePlot(Long id) {
        // 校验存在
        validatePlotExists(id);
        // 删除
        plotMapper.deleteById(id);
    }

    @Override
        public void deletePlotListByIds(List<Long> ids) {
        // 删除
        plotMapper.deleteByIds(ids);
        }


    private void validatePlotExists(Long id) {
        if (plotMapper.selectById(id) == null) {
            throw exception(PLOT_NOT_EXISTS);
        }
    }

    @Override
    public PlotDO getPlot(Long id) {
        return plotMapper.selectById(id);
    }

    @Override
    public PageResult<PlotDO> getPlotPage(PlotPageReqVO pageReqVO) {
        return plotMapper.selectPage(pageReqVO);
    }

}