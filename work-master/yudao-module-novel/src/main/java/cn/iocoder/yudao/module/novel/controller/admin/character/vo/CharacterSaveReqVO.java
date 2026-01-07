package cn.iocoder.yudao.module.novel.controller.admin.character.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 角色动力学新增/修改 Request VO")
@Data
public class CharacterSaveReqVO {

    @Schema(description = "角色ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "25809")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "25499")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "角色名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "王五")
    @NotEmpty(message = "角色名称不能为空")
    private String name;

    @Schema(description = "角色类型", example = "1")
    private String type;

    @Schema(description = "角色描述", example = "随便")
    private String description;

    @Schema(description = "角色背景")
    private String background;

    @Schema(description = "性格特征")
    private String personality;

    @Schema(description = "外貌特征")
    private String appearance;

    @Schema(description = "角色关系，JSON格式")
    private String relationships;

    @Schema(description = "动力学三角：表面追求、深层渴望、灵魂需求")
    private String dynamicsTriangle;

    @Schema(description = "核心冲突网")
    private String coreConflict;

}