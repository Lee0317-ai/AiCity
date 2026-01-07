package cn.iocoder.yudao.module.novel.controller.admin.review.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 审阅修改 Response VO")
@Data
@ExcelIgnoreUnannotated
public class ReviewRespVO {

    @Schema(description = "审阅ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "3904")
    @ExcelProperty("审阅ID")
    private Long id;

    @Schema(description = "章节ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "15297")
    @ExcelProperty("章节ID")
    private Long chapterId;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "19292")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "审阅类型：devil-魔鬼编辑，humanize-文风拟合", requiredMode = Schema.RequiredMode.REQUIRED, example = "1")
    @ExcelProperty("审阅类型：devil-魔鬼编辑，humanize-文风拟合")
    private String type;

    @Schema(description = "原始内容")
    @ExcelProperty("原始内容")
    private String originalContent;

    @Schema(description = "优化后内容")
    @ExcelProperty("优化后内容")
    private String optimizedContent;

    @Schema(description = "审阅建议，JSON格式")
    @ExcelProperty("审阅建议，JSON格式")
    private String suggestions;

    @Schema(description = "状态：pending-待处理，resolved-已解决，ignored-已忽略", requiredMode = Schema.RequiredMode.REQUIRED, example = "2")
    @ExcelProperty("状态：pending-待处理，resolved-已解决，ignored-已忽略")
    private String status;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}