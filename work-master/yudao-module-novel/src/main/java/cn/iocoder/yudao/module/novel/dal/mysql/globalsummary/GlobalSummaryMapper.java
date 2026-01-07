package cn.iocoder.yudao.module.novel.dal.mysql.globalsummary;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.globalsummary.GlobalSummaryDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo.*;

/**
 * 全局摘要 Mapper
 *
 * @author Lee
 */
@Mapper
public interface GlobalSummaryMapper extends BaseMapperX<GlobalSummaryDO> {

    default PageResult<GlobalSummaryDO> selectPage(GlobalSummaryPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<GlobalSummaryDO>()
                .eqIfPresent(GlobalSummaryDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(GlobalSummaryDO::getContent, reqVO.getContent())
                .eqIfPresent(GlobalSummaryDO::getCurrentChapter, reqVO.getCurrentChapter())
                .eqIfPresent(GlobalSummaryDO::getStoryProgress, reqVO.getStoryProgress())
                .eqIfPresent(GlobalSummaryDO::getCorePlotlines, reqVO.getCorePlotlines())
                .eqIfPresent(GlobalSummaryDO::getCharacterArcs, reqVO.getCharacterArcs())
                .eqIfPresent(GlobalSummaryDO::getUnresolvedConflicts, reqVO.getUnresolvedConflicts())
                .betweenIfPresent(GlobalSummaryDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(GlobalSummaryDO::getId));
    }

}