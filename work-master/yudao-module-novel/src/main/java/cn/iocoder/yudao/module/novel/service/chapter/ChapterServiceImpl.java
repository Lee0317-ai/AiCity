package cn.iocoder.yudao.module.novel.service.chapter;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.chapter.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.chapter.ChapterDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.chapter.ChapterMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 章节 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class ChapterServiceImpl implements ChapterService {

    @Resource
    private ChapterMapper chapterMapper;

    @Override
    public Long createChapter(ChapterSaveReqVO createReqVO) {
        // 插入
        ChapterDO chapter = BeanUtils.toBean(createReqVO, ChapterDO.class);
        chapterMapper.insert(chapter);

        // 返回
        return chapter.getId();
    }

    @Override
    public void updateChapter(ChapterSaveReqVO updateReqVO) {
        // 校验存在
        validateChapterExists(updateReqVO.getId());
        // 更新
        ChapterDO updateObj = BeanUtils.toBean(updateReqVO, ChapterDO.class);
        chapterMapper.updateById(updateObj);
    }

    @Override
    public void deleteChapter(Long id) {
        // 校验存在
        validateChapterExists(id);
        // 删除
        chapterMapper.deleteById(id);
    }

    @Override
        public void deleteChapterListByIds(List<Long> ids) {
        // 删除
        chapterMapper.deleteByIds(ids);
        }


    private void validateChapterExists(Long id) {
        if (chapterMapper.selectById(id) == null) {
            throw exception(CHAPTER_NOT_EXISTS);
        }
    }

    @Override
    public ChapterDO getChapter(Long id) {
        return chapterMapper.selectById(id);
    }

    @Override
    public PageResult<ChapterDO> getChapterPage(ChapterPageReqVO pageReqVO) {
        return chapterMapper.selectPage(pageReqVO);
    }

}