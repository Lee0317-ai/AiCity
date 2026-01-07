package cn.iocoder.yudao.module.novel.dal.mysql.review;

import java.util.*;

import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.mybatis.core.query.LambdaQueryWrapperX;
import cn.iocoder.yudao.framework.mybatis.core.mapper.BaseMapperX;
import cn.iocoder.yudao.module.novel.dal.dataobject.review.ReviewDO;
import org.apache.ibatis.annotations.Mapper;
import cn.iocoder.yudao.module.novel.controller.admin.review.vo.*;

/**
 * 审阅修改 Mapper
 *
 * @author Lee
 */
@Mapper
public interface ReviewMapper extends BaseMapperX<ReviewDO> {

    default PageResult<ReviewDO> selectPage(ReviewPageReqVO reqVO) {
        return selectPage(reqVO, new LambdaQueryWrapperX<ReviewDO>()
                .eqIfPresent(ReviewDO::getChapterId, reqVO.getChapterId())
                .eqIfPresent(ReviewDO::getProjectId, reqVO.getProjectId())
                .eqIfPresent(ReviewDO::getType, reqVO.getType())
                .eqIfPresent(ReviewDO::getOriginalContent, reqVO.getOriginalContent())
                .eqIfPresent(ReviewDO::getOptimizedContent, reqVO.getOptimizedContent())
                .eqIfPresent(ReviewDO::getSuggestions, reqVO.getSuggestions())
                .eqIfPresent(ReviewDO::getStatus, reqVO.getStatus())
                .betweenIfPresent(ReviewDO::getCreateTime, reqVO.getCreateTime())
                .orderByDesc(ReviewDO::getId));
    }

}