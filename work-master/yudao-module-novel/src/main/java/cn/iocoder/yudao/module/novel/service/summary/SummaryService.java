package cn.iocoder.yudao.module.novel.service.summary;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.summary.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.summary.SummaryDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 章节摘要 Service 接口
 *
 * @author Lee
 */
public interface SummaryService {

    /**
     * 创建章节摘要
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createSummary(@Valid SummarySaveReqVO createReqVO);

    /**
     * 更新章节摘要
     *
     * @param updateReqVO 更新信息
     */
    void updateSummary(@Valid SummarySaveReqVO updateReqVO);

    /**
     * 删除章节摘要
     *
     * @param id 编号
     */
    void deleteSummary(Long id);

    /**
    * 批量删除章节摘要
    *
    * @param ids 编号
    */
    void deleteSummaryListByIds(List<Long> ids);

    /**
     * 获得章节摘要
     *
     * @param id 编号
     * @return 章节摘要
     */
    SummaryDO getSummary(Long id);

    /**
     * 获得章节摘要分页
     *
     * @param pageReqVO 分页查询
     * @return 章节摘要分页
     */
    PageResult<SummaryDO> getSummaryPage(SummaryPageReqVO pageReqVO);

}