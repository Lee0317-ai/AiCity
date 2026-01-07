package cn.iocoder.yudao.module.novel.controller.admin.globalsummary;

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

import cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.globalsummary.GlobalSummaryDO;
import cn.iocoder.yudao.module.novel.service.globalsummary.GlobalSummaryService;

@Tag(name = "管理后台 - 全局摘要")
@RestController
@RequestMapping("/novel/global-summary")
@Validated
public class GlobalSummaryController {

    @Resource
    private GlobalSummaryService globalSummaryService;

    @PostMapping("/create")
    @Operation(summary = "创建全局摘要")
    @PreAuthorize("@ss.hasPermission('novel:global-summary:create')")
    public CommonResult<Long> createGlobalSummary(@Valid @RequestBody GlobalSummarySaveReqVO createReqVO) {
        return success(globalSummaryService.createGlobalSummary(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新全局摘要")
    @PreAuthorize("@ss.hasPermission('novel:global-summary:update')")
    public CommonResult<Boolean> updateGlobalSummary(@Valid @RequestBody GlobalSummarySaveReqVO updateReqVO) {
        globalSummaryService.updateGlobalSummary(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除全局摘要")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:global-summary:delete')")
    public CommonResult<Boolean> deleteGlobalSummary(@RequestParam("id") Long id) {
        globalSummaryService.deleteGlobalSummary(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除全局摘要")
                @PreAuthorize("@ss.hasPermission('novel:global-summary:delete')")
    public CommonResult<Boolean> deleteGlobalSummaryList(@RequestParam("ids") List<Long> ids) {
        globalSummaryService.deleteGlobalSummaryListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得全局摘要")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:global-summary:query')")
    public CommonResult<GlobalSummaryRespVO> getGlobalSummary(@RequestParam("id") Long id) {
        GlobalSummaryDO globalSummary = globalSummaryService.getGlobalSummary(id);
        return success(BeanUtils.toBean(globalSummary, GlobalSummaryRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得全局摘要分页")
    @PreAuthorize("@ss.hasPermission('novel:global-summary:query')")
    public CommonResult<PageResult<GlobalSummaryRespVO>> getGlobalSummaryPage(@Valid GlobalSummaryPageReqVO pageReqVO) {
        PageResult<GlobalSummaryDO> pageResult = globalSummaryService.getGlobalSummaryPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, GlobalSummaryRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出全局摘要 Excel")
    @PreAuthorize("@ss.hasPermission('novel:global-summary:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportGlobalSummaryExcel(@Valid GlobalSummaryPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<GlobalSummaryDO> list = globalSummaryService.getGlobalSummaryPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "全局摘要.xls", "数据", GlobalSummaryRespVO.class,
                        BeanUtils.toBean(list, GlobalSummaryRespVO.class));
    }

}