package cn.iocoder.yudao.module.novel.controller.admin.chapter.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 章节分页 Request VO")
@Data
public class ChapterPageReqVO extends PageParam {

    @Schema(description = "项目ID", example = "7964")
    private Long projectId;

    @Schema(description = "关联蓝图ID", example = "13237")
    private Long blueprintId;

    @Schema(description = "章节编号")
    private Integer chapterNumber;

    @Schema(description = "章节标题")
    private String title;

    @Schema(description = "章节内容")
    private String content;

    @Schema(description = "章节字数", example = "20004")
    private Integer wordCount;

    @Schema(description = "是否AI生成：1-是，0-否")
    private Integer aiGenerated;

    @Schema(description = "状态：1-草稿，2-已发布", example = "1")
    private Integer status;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}