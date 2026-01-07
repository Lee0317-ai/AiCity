package cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import java.math.BigDecimal;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 全局摘要 Response VO")
@Data
@ExcelIgnoreUnannotated
public class GlobalSummaryRespVO {

    @Schema(description = "全局摘要ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "28454")
    @ExcelProperty("全局摘要ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "11114")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "摘要内容", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("摘要内容")
    private String content;

    @Schema(description = "当前章节", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("当前章节")
    private Integer currentChapter;

    @Schema(description = "故事进度（百分比）", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("故事进度（百分比）")
    private BigDecimal storyProgress;

    @Schema(description = "核心情节线，JSON格式")
    @ExcelProperty("核心情节线，JSON格式")
    private String corePlotlines;

    @Schema(description = "角色弧线，JSON格式")
    @ExcelProperty("角色弧线，JSON格式")
    private String characterArcs;

    @Schema(description = "未解决冲突，JSON格式")
    @ExcelProperty("未解决冲突，JSON格式")
    private String unresolvedConflicts;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}