package cn.iocoder.yudao.module.novel.dal.dataobject.globalsummary;

import lombok.*;
import java.util.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 全局摘要 DO
 *
 * @author Lee
 */
@TableName("novel_global_summary")
@KeySequence("novel_global_summary_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GlobalSummaryDO extends BaseDO {

    /**
     * 全局摘要ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 摘要内容
     */
    private String content;
    /**
     * 当前章节
     */
    private Integer currentChapter;
    /**
     * 故事进度（百分比）
     */
    private BigDecimal storyProgress;
    /**
     * 核心情节线，JSON格式
     */
    private String corePlotlines;
    /**
     * 角色弧线，JSON格式
     */
    private String characterArcs;
    /**
     * 未解决冲突，JSON格式
     */
    private String unresolvedConflicts;


}