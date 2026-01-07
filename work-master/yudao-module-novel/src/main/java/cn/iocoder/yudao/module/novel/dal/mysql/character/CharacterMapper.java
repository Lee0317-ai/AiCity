package cn.iocoder.yudao.module.novel.dal.mysql.character;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.character.CharacterDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.character.vo.*;

/**
 * 角色动力学 Mapper
 *
 * @author Lee
 */
@Mapper
public interface CharacterMapper extends BaseMapperX<CharacterDO> {

    default PageResult<CharacterDO> selectPage(CharacterPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<CharacterDO>()
                .eqIfPresent(CharacterDO::getProjectId, reqVO.getProjectId())
                .likeIfPresent(CharacterDO::getName, reqVO.getName())
                .eqIfPresent(CharacterDO::getType, reqVO.getType())
                .eqIfPresent(CharacterDO::getDescription, reqVO.getDescription())
                .eqIfPresent(CharacterDO::getBackground, reqVO.getBackground())
                .eqIfPresent(CharacterDO::getPersonality, reqVO.getPersonality())
                .eqIfPresent(CharacterDO::getAppearance, reqVO.getAppearance())
                .eqIfPresent(CharacterDO::getRelationships, reqVO.getRelationships())
                .eqIfPresent(CharacterDO::getDynamicsTriangle, reqVO.getDynamicsTriangle())
                .eqIfPresent(CharacterDO::getCoreConflict, reqVO.getCoreConflict())
                .betweenIfPresent(CharacterDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(CharacterDO::getId));
    }

}