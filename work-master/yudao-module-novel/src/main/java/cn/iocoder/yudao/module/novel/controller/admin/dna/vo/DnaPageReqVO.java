package cn.iocoder.yudao.module.novel.controller.admin.dna.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 核心DNA分页 Request VO")
@Data
public class DnaPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "17978")
    private Long projectId;

    @Schema(description = "故事核心DNA")
    private String storyDna;

    @Schema(description = "主角设定")
    private String protagonist;

    @Schema(description = "核心冲突")
    private String coreConflict;

    @Schema(description = "故事走向")
    private String storyDirection;

    @Schema(description = "情感基调")
    private String emotionalTone;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}