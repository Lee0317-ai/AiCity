package cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 章节蓝图分页 Request VO")
@Data
public class BlueprintPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "21863")
    private Long projectId;

    @Schema(description = "章节编号")
    private Integer chapterNumber;

    @Schema(description = "章节标题")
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

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}