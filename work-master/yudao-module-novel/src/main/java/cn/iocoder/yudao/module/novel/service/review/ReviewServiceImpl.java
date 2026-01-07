package cn.iocoder.yudao.module.novel.service.review;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.review.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.review.ReviewDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.review.ReviewMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 审阅修改 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class ReviewServiceImpl implements ReviewService {

    @Resource
    private ReviewMapper reviewMapper;

    @Override
    public Long createReview(ReviewSaveReqVO createReqVO) {
        // 插入
        ReviewDO review = BeanUtils.toBean(createReqVO, ReviewDO.class);
        reviewMapper.insert(review);

        // 返回
        return review.getId();
    }

    @Override
    public void updateReview(ReviewSaveReqVO updateReqVO) {
        // 校验存在
        validateReviewExists(updateReqVO.getId());
        // 更新
        ReviewDO updateObj = BeanUtils.toBean(updateReqVO, ReviewDO.class);
        reviewMapper.updateById(updateObj);
    }

    @Override
    public void deleteReview(Long id) {
        // 校验存在
        validateReviewExists(id);
        // 删除
        reviewMapper.deleteById(id);
    }

    @Override
        public void deleteReviewListByIds(List<Long> ids) {
        // 删除
        reviewMapper.deleteByIds(ids);
        }


    private void validateReviewExists(Long id) {
        if (reviewMapper.selectById(id) == null) {
            throw exception(REVIEW_NOT_EXISTS);
        }
    }

    @Override
    public ReviewDO getReview(Long id) {
        return reviewMapper.selectById(id);
    }

    @Override
    public PageResult<ReviewDO> getReviewPage(ReviewPageReqVO pageReqVO) {
        return reviewMapper.selectPage(pageReqVO);
    }

}