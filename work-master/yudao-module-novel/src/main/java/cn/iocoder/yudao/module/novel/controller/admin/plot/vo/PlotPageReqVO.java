package cn.iocoder.yudao.module.novel.controller.admin.plot.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 情节架构分页 Request VO")
@Data
public class PlotPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "23458")
    private Long projectId;

    @Schema(description = "标题")
    private String title;

    @Schema(description = "结构类型：three_act-三幕式，hero_journey-英雄之旅等", example = "1")
    private String structureType;

    @Schema(description = "情节内容")
    private String content;

    @Schema(description = "关键情节点，JSON格式")
    private String plotPoints;

    @Schema(description = "情感曲线，JSON格式")
    private String emotionalCurve;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}