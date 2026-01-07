package cn.iocoder.yudao.module.novel.controller.admin.project.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;
import cn.idev.excel.annotation.*;

@Schema(description = "管理后台 - 小说项目 Response VO")
@Data
@ExcelIgnoreUnannotated
public class ProjectRespVO {

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "4901")
    @ExcelProperty("项目ID")
    private Long id;

    @Schema(description = "项目名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "王五")
    @ExcelProperty("项目名称")
    private String name;

    @Schema(description = "小说书名")
    @ExcelProperty("小说书名")
    private String title;

    @Schema(description = "一句话爆梗")
    @ExcelProperty("一句话爆梗")
    private String logline;

    @Schema(description = "小说类型", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("小说类型")
    private String genre;

    @Schema(description = "状态：1-进行中，2-已完成，3-暂停", requiredMode = Schema.RequiredMode.REQUIRED, example = "2")
    @ExcelProperty("状态：1-进行中，2-已完成，3-暂停")
    private Integer status;

    @Schema(description = "目标字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("目标字数")
    private Integer targetWords;

    @Schema(description = "当前字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("当前字数")
    private Integer currentWords;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}