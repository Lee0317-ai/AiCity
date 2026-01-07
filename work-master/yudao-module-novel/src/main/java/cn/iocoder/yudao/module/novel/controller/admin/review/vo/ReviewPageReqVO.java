package cn.iocoder.yudao.module.novel.controller.admin.review.vo;

import lombok.*;
import java.util.*;
import io.swagger.v3.oas.annotations.media.Schema;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

import static cn.iocoder.yudao.framework.common.util.date.DateUtils.FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND;

@Schema(description = "管理后台 - 审阅修改分页 Request VO")
@Data
public class ReviewPageReqVO extends PageParam {

    @Schema(description = "章节ID", example = "15297")
    private Long chapterId;

    @Schema(description = "项目ID", example = "19292")
    private Long projectId;

    @Schema(description = "审阅类型：devil-魔鬼编辑，humanize-文风拟合", example = "1")
    private String type;

    @Schema(description = "原始内容")
    private String originalContent;

    @Schema(description = "优化后内容")
    private String optimizedContent;

    @Schema(description = "审阅建议，JSON格式")
    private String suggestions;

    @Schema(description = "状态：pending-待处理，resolved-已解决，ignored-已忽略", example = "2")
    private String status;

    @Schema(description = "创建时间")
    @DateTimeFormat(pattern = FORMAT_YEAR_MONTH_DAY_HOUR_MINUTE_SECOND)
    private LocalDateTime[] createTime;

}