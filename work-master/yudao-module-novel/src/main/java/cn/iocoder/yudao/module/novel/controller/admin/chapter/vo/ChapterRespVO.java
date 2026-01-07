package cn.iocoder.yudao.module.novel.controller.admin.chapter.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 章节 Response VO")
@Data
@ExcelIgnoreUnannotated
public class ChapterRespVO {

    @Schema(description = "章节ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "29662")
    @ExcelProperty("章节ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "7964")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "关联蓝图ID", example = "13237")
    @ExcelProperty("关联蓝图ID")
    private Long blueprintId;

    @Schema(description = "章节编号", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("章节编号")
    private Integer chapterNumber;

    @Schema(description = "章节标题", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("章节标题")
    private String title;

    @Schema(description = "章节内容")
    @ExcelProperty("章节内容")
    private String content;

    @Schema(description = "章节字数", requiredMode = Schema.RequiredMode.REQUIRED, example = "20004")
    @ExcelProperty("章节字数")
    private Integer wordCount;

    @Schema(description = "是否AI生成：1-是，0-否", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("是否AI生成：1-是，0-否")
    private Integer aiGenerated;

    @Schema(description = "状态：1-草稿，2-已发布", requiredMode = Schema.RequiredMode.REQUIRED, example = "1")
    @ExcelProperty("状态：1-草稿，2-已发布")
    private Integer status;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}