package cn.iocoder.yudao.module.novel.controller.admin.summary.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 章节摘要新增/修改 Request VO")
@Data
public class SummarySaveReqVO {

    @Schema(description = "摘要ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "20856")
    private Long id;

    @Schema(description = "章节ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "12087")
    @NotNull(message = "章节ID不能为空")
    private Long chapterId;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "25473")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "摘要内容", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "摘要内容不能为空")
    private String content;

    @Schema(description = "关键词，逗号分隔")
    private String keywords;

    @Schema(description = "核心事件，JSON格式")
    private String coreEvents;

    @Schema(description = "角色变化，JSON格式")
    private String characterChanges;

}