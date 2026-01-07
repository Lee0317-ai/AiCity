package cn.iocoder.yudao.module.novel.service.review;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.review.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.review.ReviewDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 审阅修改 Service 接口
 *
 * @author Lee
 */
public interface ReviewService {

    /**
     * 创建审阅修改
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createReview(@Valid ReviewSaveReqVO createReqVO);

    /**
     * 更新审阅修改
     *
     * @param updateReqVO 更新信息
     */
    void updateReview(@Valid ReviewSaveReqVO updateReqVO);

    /**
     * 删除审阅修改
     *
     * @param id 编号
     */
    void deleteReview(Long id);

    /**
    * 批量删除审阅修改
    *
    * @param ids 编号
    */
    void deleteReviewListByIds(List<Long> ids);

    /**
     * 获得审阅修改
     *
     * @param id 编号
     * @return 审阅修改
     */
    ReviewDO getReview(Long id);

    /**
     * 获得审阅修改分页
     *
     * @param pageReqVO 分页查询
     * @return 审阅修改分页
     */
    PageResult<ReviewDO> getReviewPage(ReviewPageReqVO pageReqVO);

}