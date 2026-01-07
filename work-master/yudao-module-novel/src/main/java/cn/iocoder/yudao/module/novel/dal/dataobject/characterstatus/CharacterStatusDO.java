package cn.iocoder.yudao.module.novel.dal.dataobject.characterstatus;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 角色状态 DO
 *
 * @author Lee
 */
@TableName("novel_character_status")
@KeySequence("novel_character_status_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CharacterStatusDO extends BaseDO {

    /**
     * 角色状态ID
     */
    @TableId
    private Long id;
    /**
     * 角色ID
     */
    private Long characterId;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 当前状态
     */
    private String currentStatus;
    /**
     * 状态历史，JSON格式
     */
    private String statusHistory;
    /**
     * 章节编号
     */
    private Integer chapterNumber;
    /**
     * 当前位置
     */
    private String location;
    /**
     * 情绪状态
     */
    private String emotionalState;
    /**
     * 当前关系状态，JSON格式
     */
    private String relationships;


}