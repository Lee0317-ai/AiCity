package cn.iocoder.yudao.module.novel.dal.mysql.summary;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.summary.SummaryDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.summary.vo.*;

/**
 * 章节摘要 Mapper
 *
 * @author Lee
 */
@Mapper
public interface SummaryMapper extends BaseMapperX<SummaryDO> {

    default PageResult<SummaryDO> selectPage(SummaryPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<SummaryDO>()
                .eqIfPresent(SummaryDO::getChapterId, reqVO.getChapterId())
                .eqIfPresent(SummaryDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(SummaryDO::getContent, reqVO.getContent())
                .eqIfPresent(SummaryDO::getKeywords, reqVO.getKeywords())
                .eqIfPresent(SummaryDO::getCoreEvents, reqVO.getCoreEvents())
                .eqIfPresent(SummaryDO::getCharacterChanges, reqVO.getCharacterChanges())
                .betweenIfPresent(SummaryDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(SummaryDO::getId));
    }

}