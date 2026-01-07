package cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 角色状态新增/修改 Request VO")
@Data
public class CharacterStatusSaveReqVO {

    @Schema(description = "角色状态ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "30429")
    private Long id;

    @Schema(description = "角色ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "10589")
    @NotNull(message = "角色ID不能为空")
    private Long characterId;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "24778")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "当前状态", example = "2")
    private String currentStatus;

    @Schema(description = "状态历史，JSON格式")
    private String statusHistory;

    @Schema(description = "章节编号", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "章节编号不能为空")
    private Integer chapterNumber;

    @Schema(description = "当前位置")
    private String location;

    @Schema(description = "情绪状态")
    private String emotionalState;

    @Schema(description = "当前关系状态，JSON格式")
    private String relationships;

}