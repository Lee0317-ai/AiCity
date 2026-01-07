package cn.iocoder.yudao.module.novel.controller.admin.project.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 小说项目分页 Request VO")
@Data
public class ProjectPageReqVO extends PageParam {

    @Schema(description = "项目名称", example = "王五")
    private String name;

    @Schema(description = "小说书名")
    private String title;

    @Schema(description = "一句话爆梗")
    private String logline;

    @Schema(description = "小说类型")
    private String genre;

    @Schema(description = "状态：1-进行中，2-已完成，3-暂停", example = "2")
    private Integer status;

    @Schema(description = "目标字数")
    private Integer targetWords;

    @Schema(description = "当前字数")
    private Integer currentWords;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}