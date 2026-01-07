package cn.iocoder.yudao.module.novel.dal.dataobject.world;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 世界观 DO
 *
 * @author Lee
 */
@TableName("novel_world")
@KeySequence("novel_world_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorldDO extends BaseDO {

    /**
     * 世界观ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 世界观名称
     */
    private String name;
    /**
     * 物理/法则维度
     */
    private String physicalRules;
    /**
     * 社会/权力维度
     */
    private String socialStructure;
    /**
     * 表象/符号维度
     */
    private String visualSymbols;
    /**
     * 异常锚点
     */
    private String abnormalAnchors;
    /**
     * 资源分配逻辑
     */
    private String resourceAllocation;
    /**
     * 绝对禁忌
     */
    private String absoluteTaboo;


}