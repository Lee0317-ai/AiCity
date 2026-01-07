package cn.iocoder.yudao.module.novel.controller.admin.world.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 世界观分页 Request VO")
@Data
public class WorldPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "21953")
    private Long projectId;

    @Schema(description = "世界观名称", example = "张三")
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

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}