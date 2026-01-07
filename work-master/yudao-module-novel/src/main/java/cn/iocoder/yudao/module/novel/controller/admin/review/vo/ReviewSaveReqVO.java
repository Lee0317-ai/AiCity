package cn.iocoder.yudao.module.novel.controller.admin.review.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 审阅修改新增/修改 Request VO")
@Data
public class ReviewSaveReqVO {

    @Schema(description = "审阅ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "3904")
    private Long id;

    @Schema(description = "章节ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "15297")
    @NotNull(message = "章节ID不能为空")
    private Long chapterId;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "19292")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "审阅类型：devil-魔鬼编辑，humanize-文风拟合", requiredMode = Schema.RequiredMode.REQUIRED, example = "1")
    @NotEmpty(message = "审阅类型：devil-魔鬼编辑，humanize-文风拟合不能为空")
    private String type;

    @Schema(description = "原始内容")
    private String originalContent;

    @Schema(description = "优化后内容")
    private String optimizedContent;

    @Schema(description = "审阅建议，JSON格式")
    private String suggestions;

    @Schema(description = "状态：pending-待处理，resolved-已解决，ignored-已忽略", requiredMode = Schema.RequiredMode.REQUIRED, example = "2")
    @NotEmpty(message = "状态：pending-待处理，resolved-已解决，ignored-已忽略不能为空")
    private String status;

}