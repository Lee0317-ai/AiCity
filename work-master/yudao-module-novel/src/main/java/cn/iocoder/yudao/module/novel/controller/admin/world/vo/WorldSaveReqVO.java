package cn.iocoder.yudao.module.novel.controller.admin.world.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 世界观新增/修改 Request VO")
@Data
public class WorldSaveReqVO {

    @Schema(description = "世界观ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "13839")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "21953")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "世界观名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "张三")
    @NotEmpty(message = "世界观名称不能为空")
    private String name;

    @Schema(description = "物理/法则维度")
    private String physicalRules;

    @Schema(description = "社会/权力维度")
    private String socialStructure;

    @Schema(description = "表象/符号维度")
    private String visualSymbols;

    @Schema(description = "异常锚点")
    private String abnormalAnchors;

    @Schema(description = "资源分配逻辑")
    private String resourceAllocation;

    @Schema(description = "绝对禁忌")
    private String absoluteTaboo;

}