package cn.iocoder.yudao.module.novel.controller.admin.summary.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 章节摘要分页 Request VO")
@Data
public class SummaryPageReqVO extends PageParam {

    @Schema(description = "章节ID", example = "12087")
    private Long chapterId;

    @Schema(description = "项目ID", example = "25473")
    private Long projectId;

    @Schema(description = "摘要内容")
    private String content;

    @Schema(description = "关键词，逗号分隔")
    private String keywords;

    @Schema(description = "核心事件，JSON格式")
    private String coreEvents;

    @Schema(description = "角色变化，JSON格式")
    private String characterChanges;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}