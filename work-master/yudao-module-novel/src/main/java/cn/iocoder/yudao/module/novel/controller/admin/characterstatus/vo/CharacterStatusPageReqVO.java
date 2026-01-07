package cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 角色状态分页 Request VO")
@Data
public class CharacterStatusPageReqVO extends PageParam {

    @Schema(description = "角色ID", example = "10589")
    private Long characterId;

    @Schema(description = "项目ID", example = "24778")
    private Long projectId;

    @Schema(description = "当前状态", example = "2")
    private String currentStatus;

    @Schema(description = "状态历史，JSON格式")
    private String statusHistory;

    @Schema(description = "章节编号")
    private Integer chapterNumber;

    @Schema(description = "当前位置")
    private String location;

    @Schema(description = "情绪状态")
    private String emotionalState;

    @Schema(description = "当前关系状态，JSON格式")
    private String relationships;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}