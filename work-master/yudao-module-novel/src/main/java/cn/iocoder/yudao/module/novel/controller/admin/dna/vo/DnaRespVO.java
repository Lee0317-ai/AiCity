package cn.iocoder.yudao.module.novel.controller.admin.dna.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 核心DNA Response VO")
@Data
@ExcelIgnoreUnannotated
public class DnaRespVO {

    @Schema(description = "DNA ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "11399")
    @ExcelProperty("DNA ID")
    private Long id;

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "17978")
    @ExcelProperty("项目ID")
    private Long projectId;

    @Schema(description = "故事核心DNA", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("故事核心DNA")
    private String storyDna;

    @Schema(description = "主角设定")
    @ExcelProperty("主角设定")
    private String protagonist;

    @Schema(description = "核心冲突")
    @ExcelProperty("核心冲突")
    private String coreConflict;

    @Schema(description = "故事走向")
    @ExcelProperty("故事走向")
    private String storyDirection;

    @Schema(description = "情感基调")
    @ExcelProperty("情感基调")
    private String emotionalTone;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}