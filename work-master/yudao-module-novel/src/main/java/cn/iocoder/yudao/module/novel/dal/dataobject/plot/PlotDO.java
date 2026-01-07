package cn.iocoder.yudao.module.novel.dal.dataobject.plot;

import lombok.*;
import java.util.*;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.*;
import cn.iocoder.yudao.framework.mybatis.core.dataobject.BaseDO;

/**
 * 情节架构 DO
 *
 * @author Lee
 */
@TableName("novel_plot")
@KeySequence("novel_plot_seq") // 用于 Oracle、PostgreSQL、Kingbase、DB2、H2 数据库的主键自增。如果是 MySQL 等数据库，可不写。
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlotDO extends BaseDO {

    /**
     * 情节架构ID
     */
    @TableId
    private Long id;
    /**
     * 项目ID
     */
    private Long projectId;
    /**
     * 标题
     */
    private String title;
    /**
     * 结构类型：three_act-三幕式，hero_journey-英雄之旅等
     */
    private String structureType;
    /**
     * 情节内容
     */
    private String content;
    /**
     * 关键情节点，JSON格式
     */
    private String plotPoints;
    /**
     * 情感曲线，JSON格式
     */
    private String emotionalCurve;


}