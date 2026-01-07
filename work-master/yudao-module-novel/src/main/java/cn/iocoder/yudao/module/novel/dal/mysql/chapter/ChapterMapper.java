package cn.iocoder.yudao.module.novel.dal.mysql.chapter;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.chapter.ChapterDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.chapter.vo.*;

/**
 * 章节 Mapper
 *
 * @author Lee
 */
@Mapper
public interface ChapterMapper extends BaseMapperX<ChapterDO> {

    default PageResult<ChapterDO> selectPage(ChapterPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<ChapterDO>()
                .eqIfPresent(ChapterDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(ChapterDO::getBlueprintId, reqVO.getBlueprintId())
                .eqIfPresent(ChapterDO::getChapterNumber, reqVO.getChapterNumber())
                .eqIfPresent(ChapterDO::getTitle, reqVO.getTitle())
                .eqIfPresent(ChapterDO::getContent, reqVO.getContent())
                .eqIfPresent(ChapterDO::getWordCount, reqVO.getWordCount())
                .eqIfPresent(ChapterDO::getAiGenerated, reqVO.getAiGenerated())
                .eqIfPresent(ChapterDO::getStatus, reqVO.getStatus())
                .betweenIfPresent(ChapterDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(ChapterDO::getId));
    }

}