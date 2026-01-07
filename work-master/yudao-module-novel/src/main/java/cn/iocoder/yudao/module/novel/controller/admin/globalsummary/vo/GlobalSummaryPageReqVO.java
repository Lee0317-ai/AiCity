package cn.iocoder.yudao.module.novel.controller.admin.globalsummary.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import java.math.BigDecimal;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 全局摘要分页 Request VO")
@Data
public class GlobalSummaryPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "11114")
    private Long projectId;

    @Schema(description = "摘要内容")
    private String content;

    @Schema(description = "当前章节")
    private Integer currentChapter;

    @Schema(description = "故事进度（百分比）")
    private BigDecimal storyProgress;

    @Schema(description = "核心情节线，JSON格式")
    private String corePlotlines;

    @Schema(description = "角色弧线，JSON格式")
    private String characterArcs;

    @Schema(description = "未解决冲突，JSON格式")
    private String unresolvedConflicts;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}