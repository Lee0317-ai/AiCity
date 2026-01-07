package cn.iocoder.yudao.module.novel.dal.mysql.dna;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.dna.DnaDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.dna.vo.*;

/**
 * 核心DNA Mapper
 *
 * @author Lee
 */
@Mapper
public interface DnaMapper extends BaseMapperX<DnaDO> {

    default PageResult<DnaDO> selectPage(DnaPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<DnaDO>()
                .eqIfPresent(DnaDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(DnaDO::getStoryDna, reqVO.getStoryDna())
                .eqIfPresent(DnaDO::getProtagonist, reqVO.getProtagonist())
                .eqIfPresent(DnaDO::getCoreConflict, reqVO.getCoreConflict())
                .eqIfPresent(DnaDO::getStoryDirection, reqVO.getStoryDirection())
                .eqIfPresent(DnaDO::getEmotionalTone, reqVO.getEmotionalTone())
                .betweenIfPresent(DnaDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(DnaDO::getId));
    }

}