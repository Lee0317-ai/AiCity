package cn.iocoder.yudao.module.novel.controller.admin.characterstatus;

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

import cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.characterstatus.CharacterStatusDO;
import cn.iocoder.yudao.module.novel.service.characterstatus.CharacterStatusService;

@Tag(name = "管理后台 - 角色状态")
@RestController
@RequestMapping("/novel/character-status")
@Validated
public class CharacterStatusController {

    @Resource
    private CharacterStatusService characterStatusService;

    @PostMapping("/create")
    @Operation(summary = "创建角色状态")
    @PreAuthorize("@ss.hasPermission('novel:character-status:create')")
    public CommonResult<Long> createCharacterStatus(@Valid @RequestBody CharacterStatusSaveReqVO createReqVO) {
        return success(characterStatusService.createCharacterStatus(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新角色状态")
    @PreAuthorize("@ss.hasPermission('novel:character-status:update')")
    public CommonResult<Boolean> updateCharacterStatus(@Valid @RequestBody CharacterStatusSaveReqVO updateReqVO) {
        characterStatusService.updateCharacterStatus(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除角色状态")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:character-status:delete')")
    public CommonResult<Boolean> deleteCharacterStatus(@RequestParam("id") Long id) {
        characterStatusService.deleteCharacterStatus(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除角色状态")
                @PreAuthorize("@ss.hasPermission('novel:character-status:delete')")
    public CommonResult<Boolean> deleteCharacterStatusList(@RequestParam("ids") List<Long> ids) {
        characterStatusService.deleteCharacterStatusListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得角色状态")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:character-status:query')")
    public CommonResult<CharacterStatusRespVO> getCharacterStatus(@RequestParam("id") Long id) {
        CharacterStatusDO characterStatus = characterStatusService.getCharacterStatus(id);
        return success(BeanUtils.toBean(characterStatus, CharacterStatusRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得角色状态分页")
    @PreAuthorize("@ss.hasPermission('novel:character-status:query')")
    public CommonResult<PageResult<CharacterStatusRespVO>> getCharacterStatusPage(@Valid CharacterStatusPageReqVO pageReqVO) {
        PageResult<CharacterStatusDO> pageResult = characterStatusService.getCharacterStatusPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, CharacterStatusRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出角色状态 Excel")
    @PreAuthorize("@ss.hasPermission('novel:character-status:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportCharacterStatusExcel(@Valid CharacterStatusPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<CharacterStatusDO> list = characterStatusService.getCharacterStatusPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "角色状态.xls", "数据", CharacterStatusRespVO.class,
                        BeanUtils.toBean(list, CharacterStatusRespVO.class));
    }

}