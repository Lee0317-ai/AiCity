package cn.iocoder.yudao.module.novel.dal.mysql.characterstatus;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.characterstatus.CharacterStatusDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo.*;

/**
 * 角色状态 Mapper
 *
 * @author Lee
 */
@Mapper
public interface CharacterStatusMapper extends BaseMapperX<CharacterStatusDO> {

    default PageResult<CharacterStatusDO> selectPage(CharacterStatusPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<CharacterStatusDO>()
                .eqIfPresent(CharacterStatusDO::getCharacterId, reqVO.getCharacterId())
                .eqIfPresent(CharacterStatusDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(CharacterStatusDO::getCurrentStatus, reqVO.getCurrentStatus())
                .eqIfPresent(CharacterStatusDO::getStatusHistory, reqVO.getStatusHistory())
                .eqIfPresent(CharacterStatusDO::getChapterNumber, reqVO.getChapterNumber())
                .eqIfPresent(CharacterStatusDO::getLocation, reqVO.getLocation())
                .eqIfPresent(CharacterStatusDO::getEmotionalState, reqVO.getEmotionalState())
                .eqIfPresent(CharacterStatusDO::getRelationships, reqVO.getRelationships())
                .betweenIfPresent(CharacterStatusDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(CharacterStatusDO::getId));
    }

}