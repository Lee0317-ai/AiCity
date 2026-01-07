package cn.iocoder.yudao.module.novel.dal.dataobject.summary;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 章节摘要 DO
 *
 * @author Lee
 */
@TableName("novel_summary")
@KeySequence("novel_summary_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SummaryDO extends BaseDO {

    /**
     * 摘要ID
     */
    @TableId
    private Long id;
    /**
     * 章节ID
     */
    private Long chapterId;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 摘要内容
     */
    private String content;
    /**
     * 关键词，逗号分隔
     */
    private String keywords;
    /**
     * 核心事件，JSON格式
     */
    private String coreEvents;
    /**
     * 角色变化，JSON格式
     */
    private String characterChanges;


}