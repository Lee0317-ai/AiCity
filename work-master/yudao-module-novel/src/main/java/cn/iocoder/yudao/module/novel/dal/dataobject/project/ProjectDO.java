package cn.iocoder.yudao.module.novel.dal.dataobject.project;

import lombok.*;
import java.util.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 小说项目 DO
 *
 * @author Lee
 */
@TableName("novel_project")
@KeySequence("novel_project_seq")
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProjectDO extends BaseDO {

    /**
     * 项目ID
     */
    @TableId
    private Long id;
    
    // ==================== 基本信息 ====================
    
    /**
     * 项目名称
     */
    private String name;
    
    /**
     * 小说书名
     */
    private String title;
    
    /**
     * 一句话爆梗
     */
    private String logline;
    
    /**
     * 小说类型（男频/女频/耽美等）
     */
    private String genre;
    
    /**
     * 小说子类型（如：玄幻、言情、悬疑等）
     */
    private String subGenre;
    
    /**
     * 小说简介
     */
    private String description;
    
    /**
     * 叙事视角（第一人称/第三人称等）
     */
    private String narrativePerspective;
    
    /**
     * 目标字数
     */
    private Integer targetWords;
    
    /**
     * 当前字数
     */
    private Integer currentWords;
    
    // ==================== 创作进度 ====================
    
    /**
     * 状态：1-进行中，2-已完成，3-暂停，4-已发布
     */
    private Integer status;
    
    /**
     * 当前章节数
     */
    private Integer currentChapter;
    
    /**
     * 总章节数
     */
    private Integer totalChapters;
    
    /**
     * 创作进度（0-100）
     */
    private BigDecimal progress;
    
    /**
     * 最后创作时间
     */
    private LocalDateTime lastChapterTime;
    
    // ==================== 创作元素关联 ====================
    
    /**
     * 核心DNA状态：0-未创建，1-已创建，2-已完善
     */
    private Integer dnaStatus;
    
    /**
     * 角色库状态：0-未创建，1-已创建，2-已完善
     */
    private Integer characterStatus;
    
    /**
     * 世界观状态：0-未创建，1-已创建，2-已完善
     */
    private Integer worldStatus;
    
    /**
     * 情节架构状态：0-未创建，1-已创建，2-已完善
     */
    private Integer plotStatus;
    
    /**
     * 章节蓝图状态：0-未创建，1-已创建，2-已完善
     */
    private Integer blueprintStatus;
    
    // ==================== AI 配置 ====================
    
    /**
     * 使用的AI模型
     */
    private String aiModel;
    
    /**
     * 创作风格（幽默/严肃/轻松等）
     */
    private String writingStyle;
    
    /**
     * 内容分级（普通/成人等）
     */
    private String contentRating;
    
    // ==================== 发布信息 ====================
    
    /**
     * 发布平台
     */
    private String publishPlatform;
    
    /**
     * 发布链接
     */
    private String publishUrl;
    
    /**
     * 开始创作时间
     */
    private LocalDateTime startTime;
    
    /**
     * 预计完成时间
     */
    private LocalDateTime estimatedEndTime;
    
    /**
     * 实际完成时间
     */
    private LocalDateTime actualEndTime;
    
}