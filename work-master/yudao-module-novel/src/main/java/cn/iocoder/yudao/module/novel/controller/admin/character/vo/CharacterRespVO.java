package cn.iocoder.yudao.module.novel.controller.admin.character.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 角色动力学 Response VO")
@Data
@ExcelIgnoreUnannotated
public class CharacterRespVO {

    @Schema(description = "角色ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "25809")
    @ExcelProperty("角色ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "25499")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "角色名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "王五")
    @ExcelProperty("角色名称")
    private String name;

    @Schema(description = "角色类型", example = "1")
    @ExcelProperty("角色类型")
    private String type;

    @Schema(description = "角色描述", example = "随便")
    @ExcelProperty("角色描述")
    private String description;

    @Schema(description = "角色背景")
    @ExcelProperty("角色背景")
    private String background;

    @Schema(description = "性格特征")
    @ExcelProperty("性格特征")
    private String personality;

    @Schema(description = "外貌特征")
    @ExcelProperty("外貌特征")
    private String appearance;

    @Schema(description = "角色关系，JSON格式")
    @ExcelProperty("角色关系，JSON格式")
    private String relationships;

    @Schema(description = "动力学三角：表面追求、深层渴望、灵魂需求")
    @ExcelProperty("动力学三角：表面追求、深层渴望、灵魂需求")
    private String dynamicsTriangle;

    @Schema(description = "核心冲突网")
    @ExcelProperty("核心冲突网")
    private String coreConflict;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}