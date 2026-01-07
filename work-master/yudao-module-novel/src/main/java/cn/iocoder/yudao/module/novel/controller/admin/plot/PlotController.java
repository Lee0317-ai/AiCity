package cn.iocoder.yudao.module.novel.controller.admin.plot;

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

import cn.iocoder.yudao.module.novel.controller.admin.plot.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.plot.PlotDO;
import cn.iocoder.yudao.module.novel.service.plot.PlotService;

@Tag(name = "管理后台 - 情节架构")
@RestController
@RequestMapping("/novel/plot")
@Validated
public class PlotController {

    @Resource
    private PlotService plotService;

    @PostMapping("/create")
    @Operation(summary = "创建情节架构")
    @PreAuthorize("@ss.hasPermission('novel:plot:create')")
    public CommonResult<Long> createPlot(@Valid @RequestBody PlotSaveReqVO createReqVO) {
        return success(plotService.createPlot(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新情节架构")
    @PreAuthorize("@ss.hasPermission('novel:plot:update')")
    public CommonResult<Boolean> updatePlot(@Valid @RequestBody PlotSaveReqVO updateReqVO) {
        plotService.updatePlot(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除情节架构")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:plot:delete')")
    public CommonResult<Boolean> deletePlot(@RequestParam("id") Long id) {
        plotService.deletePlot(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除情节架构")
                @PreAuthorize("@ss.hasPermission('novel:plot:delete')")
    public CommonResult<Boolean> deletePlotList(@RequestParam("ids") List<Long> ids) {
        plotService.deletePlotListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得情节架构")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:plot:query')")
    public CommonResult<PlotRespVO> getPlot(@RequestParam("id") Long id) {
        PlotDO plot = plotService.getPlot(id);
        return success(BeanUtils.toBean(plot, PlotRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得情节架构分页")
    @PreAuthorize("@ss.hasPermission('novel:plot:query')")
    public CommonResult<PageResult<PlotRespVO>> getPlotPage(@Valid PlotPageReqVO pageReqVO) {
        PageResult<PlotDO> pageResult = plotService.getPlotPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, PlotRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出情节架构 Excel")
    @PreAuthorize("@ss.hasPermission('novel:plot:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportPlotExcel(@Valid PlotPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<PlotDO> list = plotService.getPlotPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "情节架构.xls", "数据", PlotRespVO.class,
                        BeanUtils.toBean(list, PlotRespVO.class));
    }

}