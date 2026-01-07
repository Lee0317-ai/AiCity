package cn.iocoder.yudao.module.novel.controller.admin.chapter.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 章节新增/修改 Request VO")
@Data
public class ChapterSaveReqVO {

    @Schema(description = "章节ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "29662")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "7964")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "关联蓝图ID", example = "13237")
    private Long blueprintId;

    @Schema(description = "章节编号", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "章节编号不能为空")
    private Integer chapterNumber;

    @Schema(description = "章节标题", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "章节标题不能为空")
    private String title;

    @Schema(description = "章节内容")
    private String content;

    @Schema(description = "章节字数", requiredMode = Schema.RequiredMode.REQUIRED, example = "20004")
    @NotNull(message = "章节字数不能为空")
    private Integer wordCount;

    @Schema(description = "是否AI生成：1-是，0-否", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "是否AI生成：1-是，0-否不能为空")
    private Integer aiGenerated;

    @Schema(description = "状态：1-草稿，2-已发布", requiredMode = Schema.RequiredMode.REQUIRED, example = "1")
    @NotNull(message = "状态：1-草稿，2-已发布不能为空")
    private Integer status;

}