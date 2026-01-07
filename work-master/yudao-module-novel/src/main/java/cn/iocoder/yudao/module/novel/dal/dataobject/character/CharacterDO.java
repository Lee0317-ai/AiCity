package cn.iocoder.yudao.module.novel.dal.dataobject.character;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 角色动力学 DO
 *
 * @author Lee
 */
@TableName("novel_character")
@KeySequence("novel_character_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CharacterDO extends BaseDO {

    /**
     * 角色ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 角色名称
     */
    private String name;
    /**
     * 角色类型
     */
    private String type;
    /**
     * 角色描述
     */
    private String description;
    /**
     * 角色背景
     */
    private String background;
    /**
     * 性格特征
     */
    private String personality;
    /**
     * 外貌特征
     */
    private String appearance;
    /**
     * 角色关系，JSON格式
     */
    private String relationships;
    /**
     * 动力学三角：表面追求、深层渴望、灵魂需求
     */
    private String dynamicsTriangle;
    /**
     * 核心冲突网
     */
    private String coreConflict;


}