package cn.iocoder.yudao.module.novel.controller.admin.character;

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

import cn.iocoder.yudao.module.novel.controller.admin.character.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.character.CharacterDO;
import cn.iocoder.yudao.module.novel.service.character.CharacterService;

@Tag(name = "管理后台 - 角色动力学")
@RestController
@RequestMapping("/novel/character")
@Validated
public class CharacterController {

    @Resource
    private CharacterService characterService;

    @PostMapping("/create")
    @Operation(summary = "创建角色动力学")
    @PreAuthorize("@ss.hasPermission('novel:character:create')")
    public CommonResult<Long> createCharacter(@Valid @RequestBody CharacterSaveReqVO createReqVO) {
        return success(characterService.createCharacter(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新角色动力学")
    @PreAuthorize("@ss.hasPermission('novel:character:update')")
    public CommonResult<Boolean> updateCharacter(@Valid @RequestBody CharacterSaveReqVO updateReqVO) {
        characterService.updateCharacter(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除角色动力学")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:character:delete')")
    public CommonResult<Boolean> deleteCharacter(@RequestParam("id") Long id) {
        characterService.deleteCharacter(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除角色动力学")
                @PreAuthorize("@ss.hasPermission('novel:character:delete')")
    public CommonResult<Boolean> deleteCharacterList(@RequestParam("ids") List<Long> ids) {
        characterService.deleteCharacterListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得角色动力学")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:character:query')")
    public CommonResult<CharacterRespVO> getCharacter(@RequestParam("id") Long id) {
        CharacterDO character = characterService.getCharacter(id);
        return success(BeanUtils.toBean(character, CharacterRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得角色动力学分页")
    @PreAuthorize("@ss.hasPermission('novel:character:query')")
    public CommonResult<PageResult<CharacterRespVO>> getCharacterPage(@Valid CharacterPageReqVO pageReqVO) {
        PageResult<CharacterDO> pageResult = characterService.getCharacterPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, CharacterRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出角色动力学 Excel")
    @PreAuthorize("@ss.hasPermission('novel:character:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportCharacterExcel(@Valid CharacterPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<CharacterDO> list = characterService.getCharacterPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "角色动力学.xls", "数据", CharacterRespVO.class,
                        BeanUtils.toBean(list, CharacterRespVO.class));
    }

}