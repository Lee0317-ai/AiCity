package cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 章节蓝图 Response VO")
@Data
@ExcelIgnoreUnannotated
public class BlueprintRespVO {

    @Schema(description = "蓝图ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "930")
    @ExcelProperty("蓝图ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "21863")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "章节编号", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("章节编号")
    private Integer chapterNumber;

    @Schema(description = "章节标题", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("章节标题")
    private String title;

    @Schema(description = "核心作用")
    @ExcelProperty("核心作用")
    private String coreFunction;

    @Schema(description = "节奏指标，JSON格式")
    @ExcelProperty("节奏指标，JSON格式")
    private String rhythmIndex;

    @Schema(description = "情节要点，JSON格式")
    @ExcelProperty("情节要点，JSON格式")
    private String plotPoints;

    @Schema(description = "涉及角色ID，逗号分隔")
    @ExcelProperty("涉及角色ID，逗号分隔")
    private String characterIds;

    @Schema(description = "场景设置，JSON格式")
    @ExcelProperty("场景设置，JSON格式")
    private String sceneSettings;

    @Schema(description = "埋设伏笔，JSON格式")
    @ExcelProperty("埋设伏笔，JSON格式")
    private String foreshadowing;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}