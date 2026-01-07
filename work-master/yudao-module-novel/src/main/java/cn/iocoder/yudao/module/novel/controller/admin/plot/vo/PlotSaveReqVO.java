package cn.iocoder.yudao.module.novel.controller.admin.plot.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 情节架构新增/修改 Request VO")
@Data
public class PlotSaveReqVO {

    @Schema(description = "情节架构ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "3540")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "23458")
    @NotNull(message = "项目ID不能为空")
    private Long projectId;

    @Schema(description = "标题", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "标题不能为空")
    private String title;

    @Schema(description = "结构类型：three_act-三幕式，hero_journey-英雄之旅等", example = "1")
    private String structureType;

    @Schema(description = "情节内容")
    private String content;

    @Schema(description = "关键情节点，JSON格式")
    private String plotPoints;

    @Schema(description = "情感曲线，JSON格式")
    private String emotionalCurve;

}