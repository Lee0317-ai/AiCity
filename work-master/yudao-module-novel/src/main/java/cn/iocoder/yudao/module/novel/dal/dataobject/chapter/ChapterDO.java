package cn.iocoder.yudao.module.novel.dal.dataobject.chapter;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 章节 DO
 *
 * @author Lee
 */
@TableName("novel_chapter")
@KeySequence("novel_chapter_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChapterDO extends BaseDO {

    /**
     * 章节ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 关联蓝图ID
     */
    private Long blueprintId;
    /**
     * 章节编号
     */
    private Integer chapterNumber;
    /**
     * 章节标题
     */
    private String title;
    /**
     * 章节内容
     */
    private String content;
    /**
     * 章节字数
     */
    private Integer wordCount;
    /**
     * 是否AI生成：1-是，0-否
     */
    private Integer aiGenerated;
    /**
     * 状态：1-草稿，2-已发布
     */
    private Integer status;


}