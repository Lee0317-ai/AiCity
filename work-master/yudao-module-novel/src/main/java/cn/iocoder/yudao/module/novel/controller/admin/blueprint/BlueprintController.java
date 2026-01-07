package cn.iocoder.yudao.module.novel.controller.admin.blueprint;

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

import cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.blueprint.BlueprintDO;
import cn.iocoder.yudao.module.novel.service.blueprint.BlueprintService;

@Tag(name = "管理后台 - 章节蓝图")
@RestController
@RequestMapping("/novel/blueprint")
@Validated
public class BlueprintController {

    @Resource
    private BlueprintService blueprintService;

    @PostMapping("/create")
    @Operation(summary = "创建章节蓝图")
    @PreAuthorize("@ss.hasPermission('novel:blueprint:create')")
    public CommonResult<Long> createBlueprint(@Valid @RequestBody BlueprintSaveReqVO createReqVO) {
        return success(blueprintService.createBlueprint(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新章节蓝图")
    @PreAuthorize("@ss.hasPermission('novel:blueprint:update')")
    public CommonResult<Boolean> updateBlueprint(@Valid @RequestBody BlueprintSaveReqVO updateReqVO) {
        blueprintService.updateBlueprint(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除章节蓝图")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:blueprint:delete')")
    public CommonResult<Boolean> deleteBlueprint(@RequestParam("id") Long id) {
        blueprintService.deleteBlueprint(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除章节蓝图")
                @PreAuthorize("@ss.hasPermission('novel:blueprint:delete')")
    public CommonResult<Boolean> deleteBlueprintList(@RequestParam("ids") List<Long> ids) {
        blueprintService.deleteBlueprintListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得章节蓝图")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:blueprint:query')")
    public CommonResult<BlueprintRespVO> getBlueprint(@RequestParam("id") Long id) {
        BlueprintDO blueprint = blueprintService.getBlueprint(id);
        return success(BeanUtils.toBean(blueprint, BlueprintRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得章节蓝图分页")
    @PreAuthorize("@ss.hasPermission('novel:blueprint:query')")
    public CommonResult<PageResult<BlueprintRespVO>> getBlueprintPage(@Valid BlueprintPageReqVO pageReqVO) {
        PageResult<BlueprintDO> pageResult = blueprintService.getBlueprintPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, BlueprintRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出章节蓝图 Excel")
    @PreAuthorize("@ss.hasPermission('novel:blueprint:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportBlueprintExcel(@Valid BlueprintPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<BlueprintDO> list = blueprintService.getBlueprintPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "章节蓝图.xls", "数据", BlueprintRespVO.class,
                        BeanUtils.toBean(list, BlueprintRespVO.class));
    }

}