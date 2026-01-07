package cn.iocoder.yudao.module.novel.dal.mysql.world;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.world.WorldDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.world.vo.*;

/**
 * 世界观 Mapper
 *
 * @author Lee
 */
@Mapper
public interface WorldMapper extends BaseMapperX<WorldDO> {

    default PageResult<WorldDO> selectPage(WorldPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<WorldDO>()
                .eqIfPresent(WorldDO::getProjectId, reqVO.getProjectId())
                .likeIfPresent(WorldDO::getName, reqVO.getName())
                .eqIfPresent(WorldDO::getPhysicalRules, reqVO.getPhysicalRules())
                .eqIfPresent(WorldDO::getSocialStructure, reqVO.getSocialStructure())
                .eqIfPresent(WorldDO::getVisualSymbols, reqVO.getVisualSymbols())
                .eqIfPresent(WorldDO::getAbnormalAnchors, reqVO.getAbnormalAnchors())
                .eqIfPresent(WorldDO::getResourceAllocation, reqVO.getResourceAllocation())
                .eqIfPresent(WorldDO::getAbsoluteTaboo, reqVO.getAbsoluteTaboo())
                .betweenIfPresent(WorldDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(WorldDO::getId));
    }

}