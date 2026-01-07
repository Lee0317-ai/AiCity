package cn.iocoder.yudao.module.novel.controller.admin.project.vo;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import java.util.*;
import java.math.BigDecimal;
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

    // ==================== 基本信息 ====================
    
    @Schema(description = "项目名称", requiredMode = Schema.RequiredMode.REQUIRED, example = "王五")
    @ExcelProperty("项目名称")
    private String name;

    @Schema(description = "小说书名")
    @ExcelProperty("小说书名")
    private String title;

    @Schema(description = "一句话爆梗")
    @ExcelProperty("一句话爆梗")
    private String logline;

    @Schema(description = "小说类型（男频/女频/耽美等）", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("小说类型")
    private String genre;
    
    @Schema(description = "小说子类型（如：玄幻、言情、悬疑等）")
    @ExcelProperty("小说子类型")
    private String subGenre;
    
    @Schema(description = "小说简介")
    @ExcelProperty("小说简介")
    private String description;
    
    @Schema(description = "叙事视角（第一人称/第三人称等）")
    @ExcelProperty("叙事视角")
    private String narrativePerspective;

    @Schema(description = "目标字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("目标字数")
    private Integer targetWords;

    @Schema(description = "当前字数", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("当前字数")
    private Integer currentWords;

    // ==================== 创作进度 ====================
    
    @Schema(description = "状态：1-进行中，2-已完成，3-暂停，4-已发布", requiredMode = Schema.RequiredMode.REQUIRED, example = "2")
    @ExcelProperty("状态")
    private Integer status;
    
    @Schema(description = "当前章节数")
    @ExcelProperty("当前章节数")
    private Integer currentChapter;
    
    @Schema(description = "总章节数")
    @ExcelProperty("总章节数")
    private Integer totalChapters;
    
    @Schema(description = "创作进度（0-100）")
    @ExcelProperty("创作进度")
    private BigDecimal progress;
    
    @Schema(description = "最后创作时间")
    @ExcelProperty("最后创作时间")
    private LocalDateTime lastChapterTime;

    // ==================== 创作元素关联 ====================
    
    @Schema(description = "核心DNA状态：0-未创建，1-已创建，2-已完善")
    @ExcelProperty("核心DNA状态")
    private Integer dnaStatus;
    
    @Schema(description = "角色库状态：0-未创建，1-已创建，2-已完善")
    @ExcelProperty("角色库状态")
    private Integer characterStatus;
    
    @Schema(description = "世界观状态：0-未创建，1-已创建，2-已完善")
    @ExcelProperty("世界观状态")
    private Integer worldStatus;
    
    @Schema(description = "情节架构状态：0-未创建，1-已创建，2-已完善")
    @ExcelProperty("情节架构状态")
    private Integer plotStatus;
    
    @Schema(description = "章节蓝图状态：0-未创建，1-已创建，2-已完善")
    @ExcelProperty("章节蓝图状态")
    private Integer blueprintStatus;

    // ==================== AI 配置 ====================
    
    @Schema(description = "使用的AI模型")
    @ExcelProperty("AI模型")
    private String aiModel;
    
    @Schema(description = "创作风格（幽默/严肃/轻松等）")
    @ExcelProperty("创作风格")
    private String writingStyle;
    
    @Schema(description = "内容分级（普通/成人等）")
    @ExcelProperty("内容分级")
    private String contentRating;

    // ==================== 发布信息 ====================
    
    @Schema(description = "发布平台")
    @ExcelProperty("发布平台")
    private String publishPlatform;
    
    @Schema(description = "发布链接")
    @ExcelProperty("发布链接")
    private String publishUrl;
    
    @Schema(description = "开始创作时间")
    @ExcelProperty("开始创作时间")
    private LocalDateTime startTime;
    
    @Schema(description = "预计完成时间")
    @ExcelProperty("预计完成时间")
    private LocalDateTime estimatedEndTime;
    
    @Schema(description = "实际完成时间")
    @ExcelProperty("实际完成时间")
    private LocalDateTime actualEndTime;

    @Schema(description = "创建时间", requiredMode = Schema.RequiredMode.REQUIRED)
    @ExcelProperty("创建时间")
    private LocalDateTime createTime;

}