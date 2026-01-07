package cn.iocoder.yudao.module.novel.dal.dataobject.project;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 小说项目 DO
 *
 * @author Lee
 */
@TableName("novel_project")
@KeySequence("novel_project_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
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
     * 小说类型
     */
    private String genre;
    /**
     * 状态：1-进行中，2-已完成，3-暂停
     */
    private Integer status;
    /**
     * 目标字数
     */
    private Integer targetWords;
    /**
     * 当前字数
     */
    private Integer currentWords;


}