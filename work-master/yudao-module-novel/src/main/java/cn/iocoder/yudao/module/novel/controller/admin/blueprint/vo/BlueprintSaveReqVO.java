package cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 章节蓝图新增/修改 Request VO")
@Data
public class BlueprintSaveReqVO {

    @Schema(description = "蓝图ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "930")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "21863")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "章节编号", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "章节编号不能为空")
    private Integer chapterNumber;

    @Schema(description = "章节标题", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "章节标题不能为空")
    private String title;

    @Schema(description = "核心作用")
    private String coreFunction;

    @Schema(description = "节奏指标，JSON格式")
    private String rhythmIndex;

    @Schema(description = "情节要点，JSON格式")
    private String plotPoints;

    @Schema(description = "涉及角色ID，逗号分隔")
    private String characterIds;

    @Schema(description = "场景设置，JSON格式")
    private String sceneSettings;

    @Schema(description = "埋设伏笔，JSON格式")
    private String foreshadowing;

}