package cn.iocoder.yudao.module.novel.controller.admin.plot.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 情节架构 Response VO")
@Data
@ExcelIgnoreUnannotated
public class PlotRespVO {

    @Schema(description = "情节架构ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "3540")
    @ExcelProperty("情节架构ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "23458")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "标题", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("标题")
    private String title;

    @Schema(description = "结构类型：three_act-三幕式，hero_journey-英雄之旅等", example = "1")
    @ExcelProperty("结构类型：three_act-三幕式，hero_journey-英雄之旅等")
    private String structureType;

    @Schema(description = "情节内容")
    @ExcelProperty("情节内容")
    private String content;

    @Schema(description = "关键情节点，JSON格式")
    @ExcelProperty("关键情节点，JSON格式")
    private String plotPoints;

    @Schema(description = "情感曲线，JSON格式")
    @ExcelProperty("情感曲线，JSON格式")
    private String emotionalCurve;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}