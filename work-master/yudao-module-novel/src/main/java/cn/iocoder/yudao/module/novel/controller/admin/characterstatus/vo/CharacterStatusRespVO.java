package cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 角色状态 Response VO")
@Data
@ExcelIgnoreUnannotated
public class CharacterStatusRespVO {

    @Schema(description = "角色状态ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "30429")
    @ExcelProperty("角色状态ID")
    private Long id;

    @Schema(description = "角色ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "10589")
    @ExcelProperty("角色ID")
    private Long characterId;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "24778")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "当前状态", example = "2")
    @ExcelProperty("当前状态")
    private String currentStatus;

    @Schema(description = "状态历史，JSON格式")
    @ExcelProperty("状态历史，JSON格式")
    private String statusHistory;

    @Schema(description = "章节编号", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("章节编号")
    private Integer chapterNumber;

    @Schema(description = "当前位置")
    @ExcelProperty("当前位置")
    private String location;

    @Schema(description = "情绪状态")
    @ExcelProperty("情绪状态")
    private String emotionalState;

    @Schema(description = "当前关系状态，JSON格式")
    @ExcelProperty("当前关系状态，JSON格式")
    private String relationships;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}