package cn.iocoder.yudao.module.novel.service.world;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.world.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.world.WorldDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 世界观 Service 接口
 *
 * @author Lee
 */
public interface WorldService {

    /**
     * 创建世界观
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createWorld(@Valid WorldSaveReqVO createReqVO);

    /**
     * 更新世界观
     *
     * @param updateReqVO 更新信息
     */
    void updateWorld(@Valid WorldSaveReqVO updateReqVO);

    /**
     * 删除世界观
     *
     * @param id 编号
     */
    void deleteWorld(Long id);

    /**
    * 批量删除世界观
    *
    * @param ids 编号
    */
    void deleteWorldListByIds(List<Long> ids);

    /**
     * 获得世界观
     *
     * @param id 编号
     * @return 世界观
     */
    WorldDO getWorld(Long id);

    /**
     * 获得世界观分页
     *
     * @param pageReqVO 分页查询
     * @return 世界观分页
     */
    PageResult<WorldDO> getWorldPage(WorldPageReqVO pageReqVO);

}