package cn.iocoder.yudao.module.novel.controller.admin.character.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 角色动力学分页 Request VO")
@Data
public class CharacterPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "25499")
    private Long projectId;

    @Schema(description = "角色名称", example = "王五")
    private String name;

    @Schema(description = "角色类型", example = "1")
    private String type;

    @Schema(description = "角色描述", example = "随便")
    private String description;

    @Schema(description = "角色背景")
    private String background;

    @Schema(description = "性格特征")
    private String personality;

    @Schema(description = "外貌特征")
    private String appearance;

    @Schema(description = "角色关系，JSON格式")
    private String relationships;

    @Schema(description = "动力学三角：表面追求、深层渴望、灵魂需求")
    private String dynamicsTriangle;

    @Schema(description = "核心冲突网")
    private String coreConflict;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}