package cn.iocoder.yudao.module.novel.service.summary;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.summary.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.summary.SummaryDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.summary.SummaryMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 章节摘要 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class SummaryServiceImpl implements SummaryService {

    @Resource
    private SummaryMapper summaryMapper;

    @Override
    public Long createSummary(SummarySaveReqVO createReqVO) {
        // 插入
        SummaryDO summary = BeanUtils.toBean(createReqVO, SummaryDO.class);
        summaryMapper.insert(summary);

        // 返回
        return summary.getId();
    }

    @Override
    public void updateSummary(SummarySaveReqVO updateReqVO) {
        // 校验存在
        validateSummaryExists(updateReqVO.getId());
        // 更新
        SummaryDO updateObj = BeanUtils.toBean(updateReqVO, SummaryDO.class);
        summaryMapper.updateById(updateObj);
    }

    @Override
    public void deleteSummary(Long id) {
        // 校验存在
        validateSummaryExists(id);
        // 删除
        summaryMapper.deleteById(id);
    }

    @Override
        public void deleteSummaryListByIds(List<Long> ids) {
        // 删除
        summaryMapper.deleteByIds(ids);
        }


    private void validateSummaryExists(Long id) {
        if (summaryMapper.selectById(id) == null) {
            throw exception(SUMMARY_NOT_EXISTS);
        }
    }

    @Override
    public SummaryDO getSummary(Long id) {
        return summaryMapper.selectById(id);
    }

    @Override
    public PageResult<SummaryDO> getSummaryPage(SummaryPageReqVO pageReqVO) {
        return summaryMapper.selectPage(pageReqVO);
    }

}