package cn.iocoder.yudao.module.novel.controller.admin.world;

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

import cn.iocoder.yudao.module.novel.controller.admin.world.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.world.WorldDO;
import cn.iocoder.yudao.module.novel.service.world.WorldService;

@Tag(name = "管理后台 - 世界观")
@RestController
@RequestMapping("/novel/world")
@Validated
public class WorldController {

    @Resource
    private WorldService worldService;

    @PostMapping("/create")
    @Operation(summary = "创建世界观")
    @PreAuthorize("@ss.hasPermission('novel:world:create')")
    public CommonResult<Long> createWorld(@Valid @RequestBody WorldSaveReqVO createReqVO) {
        return success(worldService.createWorld(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新世界观")
    @PreAuthorize("@ss.hasPermission('novel:world:update')")
    public CommonResult<Boolean> updateWorld(@Valid @RequestBody WorldSaveReqVO updateReqVO) {
        worldService.updateWorld(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除世界观")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:world:delete')")
    public CommonResult<Boolean> deleteWorld(@RequestParam("id") Long id) {
        worldService.deleteWorld(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除世界观")
                @PreAuthorize("@ss.hasPermission('novel:world:delete')")
    public CommonResult<Boolean> deleteWorldList(@RequestParam("ids") List<Long> ids) {
        worldService.deleteWorldListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得世界观")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:world:query')")
    public CommonResult<WorldRespVO> getWorld(@RequestParam("id") Long id) {
        WorldDO world = worldService.getWorld(id);
        return success(BeanUtils.toBean(world, WorldRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得世界观分页")
    @PreAuthorize("@ss.hasPermission('novel:world:query')")
    public CommonResult<PageResult<WorldRespVO>> getWorldPage(@Valid WorldPageReqVO pageReqVO) {
        PageResult<WorldDO> pageResult = worldService.getWorldPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, WorldRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出世界观 Excel")
    @PreAuthorize("@ss.hasPermission('novel:world:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportWorldExcel(@Valid WorldPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<WorldDO> list = worldService.getWorldPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "世界观.xls", "数据", WorldRespVO.class,
                        BeanUtils.toBean(list, WorldRespVO.class));
    }

}