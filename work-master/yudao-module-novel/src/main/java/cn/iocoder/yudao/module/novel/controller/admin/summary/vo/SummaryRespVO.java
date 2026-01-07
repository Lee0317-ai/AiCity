package cn.iocoder.yudao.module.novel.controller.admin.summary.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 章节摘要 Response VO")
@Data
@ExcelIgnoreUnannotated
public class SummaryRespVO {

    @Schema(description = "摘要ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "20856")
    @ExcelProperty("摘要ID")
    private Long id;

    @Schema(description = "章节ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "12087")
    @ExcelProperty("章节ID")
    private Long chapterId;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "25473")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "摘要内容", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("摘要内容")
    private String content;

    @Schema(description = "关键词，逗号分隔")
    @ExcelProperty("关键词，逗号分隔")
    private String keywords;

    @Schema(description = "核心事件，JSON格式")
    @ExcelProperty("核心事件，JSON格式")
    private String coreEvents;

    @Schema(description = "角色变化，JSON格式")
    @ExcelProperty("角色变化，JSON格式")
    private String characterChanges;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}