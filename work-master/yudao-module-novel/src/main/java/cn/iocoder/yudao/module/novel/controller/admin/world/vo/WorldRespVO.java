package cn.iocoder.yudao.module.novel.controller.admin.world.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 世界观 Response VO")
@Data
@ExcelIgnoreUnannotated
public class WorldRespVO {

    @Schema(description = "世界观ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "13839")
    @ExcelProperty("世界观ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "21953")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "世界观名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "张三")
    @ExcelProperty("世界观名称")
    private String name;

    @Schema(description = "物理/法则维度")
    @ExcelProperty("物理/法则维度")
    private String physicalRules;

    @Schema(description = "社会/权力维度")
    @ExcelProperty("社会/权力维度")
    private String socialStructure;

    @Schema(description = "表象/符号维度")
    @ExcelProperty("表象/符号维度")
    private String visualSymbols;

    @Schema(description = "异常锚点")
    @ExcelProperty("异常锚点")
    private String abnormalAnchors;

    @Schema(description = "资源分配逻辑")
    @ExcelProperty("资源分配逻辑")
    private String resourceAllocation;

    @Schema(description = "绝对禁忌")
    @ExcelProperty("绝对禁忌")
    private String absoluteTaboo;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}