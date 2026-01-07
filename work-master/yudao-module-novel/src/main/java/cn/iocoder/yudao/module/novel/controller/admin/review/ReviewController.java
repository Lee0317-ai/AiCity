package cn.iocoder.yudao.module.novel.controller.admin.review;

import org.springframework.web.bind.annotation.*;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.security.access.prepost.PreAuthorize;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Operation;

import jakarta.validation.constraints.*;
import jakarta.validation.*;
import jakarta.servlet.http.*;
import java.util.*;
import java.io.IOException;

import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.CommonResult;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;
import static cn.iocoder.yudao.framework.common.pojo.CommonResult.success;

import cn.iocoder.yudao.framework.excel.core.util.ExcelUtils;

import cn.iocoder.yudao.framework.apilog.core.annotation.ApiAccessLog;
import static cn.iocoder.yudao.framework.apilog.core.enums.OperateTypeEnum.*;

import cn.iocoder.yudao.module.novel.controller.admin.review.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.review.ReviewDO;
import cn.iocoder.yudao.module.novel.service.review.ReviewService;

@Tag(name = "管理后台 - 审阅修改")
@RestController
@RequestMapping("/novel/review")
@Validated
public class ReviewController {

    @Resource
    private ReviewService reviewService;

    @PostMapping("/create")
    @Operation(summary = "创建审阅修改")
    @PreAuthorize("@ss.hasPermission('novel:review:create')")
    public CommonResult<Long> createReview(@Valid @RequestBody ReviewSaveReqVO createReqVO) {
        return success(reviewService.createReview(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新审阅修改")
    @PreAuthorize("@ss.hasPermission('novel:review:update')")
    public CommonResult<Boolean> updateReview(@Valid @RequestBody ReviewSaveReqVO updateReqVO) {
        reviewService.updateReview(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除审阅修改")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:review:delete')")
    public CommonResult<Boolean> deleteReview(@RequestParam("id") Long id) {
        reviewService.deleteReview(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除审阅修改")
                @PreAuthorize("@ss.hasPermission('novel:review:delete')")
    public CommonResult<Boolean> deleteReviewList(@RequestParam("ids") List<Long> ids) {
        reviewService.deleteReviewListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得审阅修改")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:review:query')")
    public CommonResult<ReviewRespVO> getReview(@RequestParam("id") Long id) {
        ReviewDO review = reviewService.getReview(id);
        return success(BeanUtils.toBean(review, ReviewRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得审阅修改分页")
    @PreAuthorize("@ss.hasPermission('novel:review:query')")
    public CommonResult<PageResult<ReviewRespVO>> getReviewPage(@Valid ReviewPageReqVO pageReqVO) {
        PageResult<ReviewDO> pageResult = reviewService.getReviewPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, ReviewRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出审阅修改 Excel")
    @PreAuthorize("@ss.hasPermission('novel:review:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportReviewExcel(@Valid ReviewPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<ReviewDO> list = reviewService.getReviewPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "审阅修改.xls", "数据", ReviewRespVO.class,
                        BeanUtils.toBean(list, ReviewRespVO.class));
    }

}