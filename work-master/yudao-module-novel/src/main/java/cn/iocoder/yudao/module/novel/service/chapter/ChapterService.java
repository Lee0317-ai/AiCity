package cn.iocoder.yudao.module.novel.service.chapter;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.chapter.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.chapter.ChapterDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 章节 Service 接口
 *
 * @author Lee
 */
public interface ChapterService {

    /**
     * 创建章节
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createChapter(@Valid ChapterSaveReqVO createReqVO);

    /**
     * 更新章节
     *
     * @param updateReqVO 更新信息
     */
    void updateChapter(@Valid ChapterSaveReqVO updateReqVO);

    /**
     * 删除章节
     *
     * @param id 编号
     */
    void deleteChapter(Long id);

    /**
    * 批量删除章节
    *
    * @param ids 编号
    */
    void deleteChapterListByIds(List<Long> ids);

    /**
     * 获得章节
     *
     * @param id 编号
     * @return 章节
     */
    ChapterDO getChapter(Long id);

    /**
     * 获得章节分页
     *
     * @param pageReqVO 分页查询
     * @return 章节分页
     */
    PageResult<ChapterDO> getChapterPage(ChapterPageReqVO pageReqVO);

}