package cn.iocoder.yudao.module.novel.service.globalsummary;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.globalsummary.GlobalSummaryDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 全局摘要 Service 接口
 *
 * @author Lee
 */
public interface GlobalSummaryService {

    /**
     * 创建全局摘要
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createGlobalSummary(@Valid GlobalSummarySaveReqVO createReqVO);

    /**
     * 更新全局摘要
     *
     * @param updateReqVO 更新信息
     */
    void updateGlobalSummary(@Valid GlobalSummarySaveReqVO updateReqVO);

    /**
     * 删除全局摘要
     *
     * @param id 编号
     */
    void deleteGlobalSummary(Long id);

    /**
    * 批量删除全局摘要
    *
    * @param ids 编号
    */
    void deleteGlobalSummaryListByIds(List<Long> ids);

    /**
     * 获得全局摘要
     *
     * @param id 编号
     * @return 全局摘要
     */
    GlobalSummaryDO getGlobalSummary(Long id);

    /**
     * 获得全局摘要分页
     *
     * @param pageReqVO 分页查询
     * @return 全局摘要分页
     */
    PageResult<GlobalSummaryDO> getGlobalSummaryPage(GlobalSummaryPageReqVO pageReqVO);

}