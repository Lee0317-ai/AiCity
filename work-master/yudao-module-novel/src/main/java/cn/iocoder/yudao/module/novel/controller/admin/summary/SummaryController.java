package cn.iocoder.yudao.module.novel.controller.admin.summary;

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

import cn.iocoder.yudao.module.novel.controller.admin.summary.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.summary.SummaryDO;
import cn.iocoder.yudao.module.novel.service.summary.SummaryService;

@Tag(name = "管理后台 - 章节摘要")
@RestController
@RequestMapping("/novel/summary")
@Validated
public class SummaryController {

    @Resource
    private SummaryService summaryService;

    @PostMapping("/create")
    @Operation(summary = "创建章节摘要")
    @PreAuthorize("@ss.hasPermission('novel:summary:create')")
    public CommonResult<Long> createSummary(@Valid @RequestBody SummarySaveReqVO createReqVO) {
        return success(summaryService.createSummary(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新章节摘要")
    @PreAuthorize("@ss.hasPermission('novel:summary:update')")
    public CommonResult<Boolean> updateSummary(@Valid @RequestBody SummarySaveReqVO updateReqVO) {
        summaryService.updateSummary(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除章节摘要")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:summary:delete')")
    public CommonResult<Boolean> deleteSummary(@RequestParam("id") Long id) {
        summaryService.deleteSummary(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除章节摘要")
                @PreAuthorize("@ss.hasPermission('novel:summary:delete')")
    public CommonResult<Boolean> deleteSummaryList(@RequestParam("ids") List<Long> ids) {
        summaryService.deleteSummaryListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得章节摘要")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:summary:query')")
    public CommonResult<SummaryRespVO> getSummary(@RequestParam("id") Long id) {
        SummaryDO summary = summaryService.getSummary(id);
        return success(BeanUtils.toBean(summary, SummaryRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得章节摘要分页")
    @PreAuthorize("@ss.hasPermission('novel:summary:query')")
    public CommonResult<PageResult<SummaryRespVO>> getSummaryPage(@Valid SummaryPageReqVO pageReqVO) {
        PageResult<SummaryDO> pageResult = summaryService.getSummaryPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, SummaryRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出章节摘要 Excel")
    @PreAuthorize("@ss.hasPermission('novel:summary:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportSummaryExcel(@Valid SummaryPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<SummaryDO> list = summaryService.getSummaryPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "章节摘要.xls", "数据", SummaryRespVO.class,
                        BeanUtils.toBean(list, SummaryRespVO.class));
    }

}