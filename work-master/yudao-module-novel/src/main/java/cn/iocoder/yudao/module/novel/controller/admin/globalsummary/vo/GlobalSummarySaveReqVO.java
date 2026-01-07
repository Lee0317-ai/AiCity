package cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Schema(description = "管理后台 - 全局摘要新增/修改 Request VO")
@Data
public class GlobalSummarySaveReqVO {

    @Schema(description = "全局摘要ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "28454")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "11114")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "摘要内容", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "摘要内容不能为空")
    private String content;

    @Schema(description = "当前章节", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "当前章节不能为空")
    private Integer currentChapter;

    @Schema(description = "故事进度（百分比）", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "故事进度（百分比）不能为空")
    private BigDecimal storyProgress;

    @Schema(description = "核心情节线，JSON格式")
    private String corePlotlines;

    @Schema(description = "角色弧线，JSON格式")
    private String characterArcs;

    @Schema(description = "未解决冲突，JSON格式")
    private String unresolvedConflicts;

}