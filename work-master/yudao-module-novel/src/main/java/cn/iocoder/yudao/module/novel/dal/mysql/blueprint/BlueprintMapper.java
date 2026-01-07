package cn.iocoder.yudao.module.novel.dal.mysql.blueprint;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.blueprint.BlueprintDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo.*;

/**
 * 章节蓝图 Mapper
 *
 * @author Lee
 */
@Mapper
public interface BlueprintMapper extends BaseMapperX<BlueprintDO> {

    default PageResult<BlueprintDO> selectPage(BlueprintPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<BlueprintDO>()
                .eqIfPresent(BlueprintDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(BlueprintDO::getChapterNumber, reqVO.getChapterNumber())
                .eqIfPresent(BlueprintDO::getTitle, reqVO.getTitle())
                .eqIfPresent(BlueprintDO::getCoreFunction, reqVO.getCoreFunction())
                .eqIfPresent(BlueprintDO::getRhythmIndex, reqVO.getRhythmIndex())
                .eqIfPresent(BlueprintDO::getPlotPoints, reqVO.getPlotPoints())
                .eqIfPresent(BlueprintDO::getCharacterIds, reqVO.getCharacterIds())
                .eqIfPresent(BlueprintDO::getSceneSettings, reqVO.getSceneSettings())
                .eqIfPresent(BlueprintDO::getForeshadowing, reqVO.getForeshadowing())
                .betweenIfPresent(BlueprintDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(BlueprintDO::getId));
    }

}