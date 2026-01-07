package cn.iocoder.yudao.module.novel.service.globalsummary;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.globalsummary.GlobalSummaryDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.globalsummary.GlobalSummaryMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 全局摘要 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class GlobalSummaryServiceImpl implements GlobalSummaryService {

    @Resource
    private GlobalSummaryMapper globalSummaryMapper;

    @Override
    public Long createGlobalSummary(GlobalSummarySaveReqVO createReqVO) {
        // 插入
        GlobalSummaryDO globalSummary = BeanUtils.toBean(createReqVO, GlobalSummaryDO.class);
        globalSummaryMapper.insert(globalSummary);

        // 返回
        return globalSummary.getId();
    }

    @Override
    public void updateGlobalSummary(GlobalSummarySaveReqVO updateReqVO) {
        // 校验存在
        validateGlobalSummaryExists(updateReqVO.getId());
        // 更新
        GlobalSummaryDO updateObj = BeanUtils.toBean(updateReqVO, GlobalSummaryDO.class);
        globalSummaryMapper.updateById(updateObj);
    }

    @Override
    public void deleteGlobalSummary(Long id) {
        // 校验存在
        validateGlobalSummaryExists(id);
        // 删除
        globalSummaryMapper.deleteById(id);
    }

    @Override
        public void deleteGlobalSummaryListByIds(List<Long> ids) {
        // 删除
        globalSummaryMapper.deleteByIds(ids);
        }


    private void validateGlobalSummaryExists(Long id) {
        if (globalSummaryMapper.selectById(id) == null) {
            throw exception(GLOBAL_SUMMARY_NOT_EXISTS);
        }
    }

    @Override
    public GlobalSummaryDO getGlobalSummary(Long id) {
        return globalSummaryMapper.selectById(id);
    }

    @Override
    public PageResult<GlobalSummaryDO> getGlobalSummaryPage(GlobalSummaryPageReqVO pageReqVO) {
        return globalSummaryMapper.selectPage(pageReqVO);
    }

}