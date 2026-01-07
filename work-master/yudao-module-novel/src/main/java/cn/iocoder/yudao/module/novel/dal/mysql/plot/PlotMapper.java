package cn.iocoder.yudao.module.novel.dal.mysql.plot;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.plot.PlotDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.plot.vo.*;

/**
 * 情节架构 Mapper
 *
 * @author Lee
 */
@Mapper
public interface PlotMapper extends BaseMapperX<PlotDO> {

    default PageResult<PlotDO> selectPage(PlotPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<PlotDO>()
                .eqIfPresent(PlotDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(PlotDO::getTitle, reqVO.getTitle())
                .eqIfPresent(PlotDO::getStructureType, reqVO.getStructureType())
                .eqIfPresent(PlotDO::getContent, reqVO.getContent())
                .eqIfPresent(PlotDO::getPlotPoints, reqVO.getPlotPoints())
                .eqIfPresent(PlotDO::getEmotionalCurve, reqVO.getEmotionalCurve())
                .betweenIfPresent(PlotDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(PlotDO::getId));
    }

}