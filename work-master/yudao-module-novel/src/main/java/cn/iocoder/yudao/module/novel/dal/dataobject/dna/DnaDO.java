package cn.iocoder.yudao.module.novel.dal.dataobject.dna;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 核心DNA DO
 *
 * @author Lee
 */
@TableName("novel_dna")
@KeySequence("novel_dna_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DnaDO extends BaseDO {

    /**
     * DNA ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 故事核心DNA
     */
    private String storyDna;
    /**
     * 主角设定
     */
    private String protagonist;
    /**
     * 核心冲突
     */
    private String coreConflict;
    /**
     * 故事走向
     */
    private String storyDirection;
    /**
     * 情感基调
     */
    private String emotionalTone;


}