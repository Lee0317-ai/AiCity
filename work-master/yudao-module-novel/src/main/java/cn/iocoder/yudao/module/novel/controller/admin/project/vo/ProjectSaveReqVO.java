package cn.iocoder.yudao.module.novel.controller.admin.project.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import java.math.BigDecimal;
import jakarta.validation.constraints.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDateTime;

@Schema(description = "管理后台 - 小说项目新增/修改 Request VO")
@Data
public class ProjectSaveReqVO {

    @Schema(description = "项目ID", requiredMode = Schema.RequiredMode.REQUIRED, example = "4901")
    private Long id;

    // ==================== 基本信息 ====================
    
    @Schema(description = "项目名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "王五")
    @NotEmpty(message = "项目名称不能为空")
    private String name;

    @Schema(description = "小说书名")
    private String title;

    @Schema(description = "一句话爆梗")
    private String logline;

    @Schema(description = "小说类型（男频/女频/耽美等）", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "小说类型不能为空")
    private String genre;
    
    @Schema(description = "小说子类型（如：玄幻、言情、悬疑等）")
    private String subGenre;
    
    @Schema(description = "小说简介")
    private String description;
    
    @Schema(description = "叙事视角（第一人称/第三人称等）")
    private String narrativePerspective;

    @Schema(description = "目标字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "目标字数不能为空")
    private Integer targetWords;

    @Schema(description = "当前字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "当前字数不能为空")
    private Integer currentWords;

    // ==================== 创作进度 ====================
    
    @Schema(description = "状态：1-进行中，2-已完成，3-暂停，4-已发布", requiredMode = Schema.RequiredMode.REQUIRED, example = "2")
    @NotNull(message = "状态不能为空")
    private Integer status;
    
    @Schema(description = "当前章节数")
    private Integer currentChapter;
    
    @Schema(description = "总章节数")
    private Integer totalChapters;
    
    @Schema(description = "创作进度（0-100）")
    private BigDecimal progress;
    
    @Schema(description = "最后创作时间")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime lastChapterTime;

    // ==================== 创作元素关联 ====================
    
    @Schema(description = "核心DNA状态：0-未创建，1-已创建，2-已完善")
    private Integer dnaStatus;
    
    @Schema(description = "角色库状态：0-未创建，1-已创建，2-已完善")
    private Integer characterStatus;
    
    @Schema(description = "世界观状态：0-未创建，1-已创建，2-已完善")
    private Integer worldStatus;
    
    @Schema(description = "情节架构状态：0-未创建，1-已创建，2-已完善")
    private Integer plotStatus;
    
    @Schema(description = "章节蓝图状态：0-未创建，1-已创建，2-已完善")
    private Integer blueprintStatus;

    // ==================== AI 配置 ====================
    
    @Schema(description = "使用的AI模型")
    private String aiModel;
    
    @Schema(description = "创作风格（幽默/严肃/轻松等）")
    private String writingStyle;
    
    @Schema(description = "内容分级（普通/成人等）")
    private String contentRating;

    // ==================== 发布信息 ====================
    
    @Schema(description = "发布平台")
    private String publishPlatform;
    
    @Schema(description = "发布链接")
    private String publishUrl;
    
    @Schema(description = "开始创作时间")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime startTime;
    
    @Schema(description = "预计完成时间")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime estimatedEndTime;
    
    @Schema(description = "实际完成时间")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime actualEndTime;

}