package cn.iocoder.yudao.module.novel.controller.admin.chapter;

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

import cn.iocoder.yudao.module.novel.controller.admin.chapter.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.chapter.ChapterDO;
import cn.iocoder.yudao.module.novel.service.chapter.ChapterService;

@Tag(name = "管理后台 - 章节")
@RestController
@RequestMapping("/novel/chapter")
@Validated
public class ChapterController {

    @Resource
    private ChapterService chapterService;

    @PostMapping("/create")
    @Operation(summary = "创建章节")
    @PreAuthorize("@ss.hasPermission('novel:chapter:create')")
    public CommonResult<Long> createChapter(@Valid @RequestBody ChapterSaveReqVO createReqVO) {
        return success(chapterService.createChapter(createReqVO));
    }

    @PutMapping("/update")
    @Operation(summary = "更新章节")
    @PreAuthorize("@ss.hasPermission('novel:chapter:update')")
    public CommonResult<Boolean> updateChapter(@Valid @RequestBody ChapterSaveReqVO updateReqVO) {
        chapterService.updateChapter(updateReqVO);
        return success(true);
    }

    @DeleteMapping("/delete")
    @Operation(summary = "删除章节")
    @Parameter(name = "id", description = "编号", required = true)
    @PreAuthorize("@ss.hasPermission('novel:chapter:delete')")
    public CommonResult<Boolean> deleteChapter(@RequestParam("id") Long id) {
        chapterService.deleteChapter(id);
        return success(true);
    }

    @DeleteMapping("/delete-list")
    @Parameter(name = "ids", description = "编号", required = true)
    @Operation(summary = "批量删除章节")
                @PreAuthorize("@ss.hasPermission('novel:chapter:delete')")
    public CommonResult<Boolean> deleteChapterList(@RequestParam("ids") List<Long> ids) {
        chapterService.deleteChapterListByIds(ids);
        return success(true);
    }

    @GetMapping("/get")
    @Operation(summary = "获得章节")
    @Parameter(name = "id", description = "编号", required = true, example = "1024")
    @PreAuthorize("@ss.hasPermission('novel:chapter:query')")
    public CommonResult<ChapterRespVO> getChapter(@RequestParam("id") Long id) {
        ChapterDO chapter = chapterService.getChapter(id);
        return success(BeanUtils.toBean(chapter, ChapterRespVO.class));
    }

    @GetMapping("/page")
    @Operation(summary = "获得章节分页")
    @PreAuthorize("@ss.hasPermission('novel:chapter:query')")
    public CommonResult<PageResult<ChapterRespVO>> getChapterPage(@Valid ChapterPageReqVO pageReqVO) {
        PageResult<ChapterDO> pageResult = chapterService.getChapterPage(pageReqVO);
        return success(BeanUtils.toBean(pageResult, ChapterRespVO.class));
    }

    @GetMapping("/export-excel")
    @Operation(summary = "导出章节 Excel")
    @PreAuthorize("@ss.hasPermission('novel:chapter:export')")
    @ApiAccessLog(operateType = EXPORT)
    public void exportChapterExcel(@Valid ChapterPageReqVO pageReqVO,
              HttpServletResponse response) throws IOException {
        pageReqVO.setPageSize(PageParam.PAGE_SIZE_NONE);
        List<ChapterDO> list = chapterService.getChapterPage(pageReqVO).getList();
        // 导出 Excel
        ExcelUtils.write(response, "章节.xls", "数据", ChapterRespVO.class,
                        BeanUtils.toBean(list, ChapterRespVO.class));
    }

}