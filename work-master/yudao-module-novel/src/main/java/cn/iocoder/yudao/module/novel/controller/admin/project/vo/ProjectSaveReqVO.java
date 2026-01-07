package cn.iocoder.yudao.module.novel.controller.admin.project.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import jakarta.validation.constraints.*;

@Schema(description = "管理后台 - 小说项目新增/修改 Request VO")
@Data
public class ProjectSaveReqVO {

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "4901")
    private Long id;

    @Schema(description = "项目名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "王五")
    @NotEmpty(message = "项目名称不能为空")
    private String name;

    @Schema(description = "小说书名")
    private String title;

    @Schema(description = "一句话爆梗")
    private String logline;

    @Schema(description = "小说类型", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "小说类型不能为空")
    private String genre;

    @Schema(description = "状态：1-进行中，2-已完成，3-暂停", requiredMode = Schema.RequiredMode.REQUIRED, example = "2")
    @NotNull(message = "状态：1-进行中，2-已完成，3-暂停不能为空")
    private Integer status;

    @Schema(description = "目标字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "目标字数不能为空")
    private Integer targetWords;

    @Schema(description = "当前字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "当前字数不能为空")
    private Integer currentWords;

}