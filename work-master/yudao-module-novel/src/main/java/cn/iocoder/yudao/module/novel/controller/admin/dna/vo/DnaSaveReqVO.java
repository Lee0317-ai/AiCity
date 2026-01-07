package cn.iocoder.yudao.module.novel.controller.admin.dna.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 核心DNA新增/修改 Request VO")
@Data
public class DnaSaveReqVO {

    @Schema(description = "DNA ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "11399")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "17978")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "故事核心DNA", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "故事核心DNA不能为空")
    private String storyDna;

    @Schema(description = "主角设定")
    private String protagonist;

    @Schema(description = "核心冲突")
    private String coreConflict;

    @Schema(description = "故事走向")
    private String storyDirection;

    @Schema(description = "情感基调")
    private String emotionalTone;

}