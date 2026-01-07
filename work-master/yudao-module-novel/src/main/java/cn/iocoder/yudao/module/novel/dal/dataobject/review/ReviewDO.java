package cn.iocoder.yudao.module.novel.dal.dataobject.review;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 审阅修改 DO
 *
 * @author Lee
 */
@TableName("novel_review")
@KeySequence("novel_review_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReviewDO extends BaseDO {

    /**
     * 审阅ID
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
     * 审阅类型：devil-魔鬼编辑，humanize-文风拟合
     */
    private String type;
    /**
     * 原始内容
     */
    private String originalContent;
    /**
     * 优化后内容
     */
    private String optimizedContent;
    /**
     * 审阅建议，JSON格式
     */
    private String suggestions;
    /**
     * 状态：pending-待处理，resolved-已解决，ignored-已忽略
     */
    private String status;


}