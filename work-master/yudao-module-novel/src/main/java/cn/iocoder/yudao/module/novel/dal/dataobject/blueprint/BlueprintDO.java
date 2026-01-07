package cn.iocoder.yudao.module.novel.dal.dataobject.blueprint;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 章节蓝图 DO
 *
 * @author Lee
 */
@TableName("novel_blueprint")
@KeySequence("novel_blueprint_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BlueprintDO extends BaseDO {

    /**
     * 蓝图ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 章节编号
     */
    private Integer chapterNumber;
    /**
     * 章节标题
     */
    private String title;
    /**
     * 核心作用
     */
    private String coreFunction;
    /**
     * 节奏指标，JSON格式
     */
    private String rhythmIndex;
    /**
     * 情节要点，JSON格式
     */
    private String plotPoints;
    /**
     * 涉及角色ID，逗号分隔
     */
    private String characterIds;
    /**
     * 场景设置，JSON格式
     */
    private String sceneSettings;
    /**
     * 埋设伏笔，JSON格式
     */
    private String foreshadowing;


}