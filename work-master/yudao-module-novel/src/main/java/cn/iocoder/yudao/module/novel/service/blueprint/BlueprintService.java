package cn.iocoder.yudao.module.novel.service.blueprint;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.blueprint.BlueprintDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 章节蓝图 Service 接口
 *
 * @author Lee
 */
public interface BlueprintService {

    /**
     * 创建章节蓝图
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createBlueprint(@Valid BlueprintSaveReqVO createReqVO);

    /**
     * 更新章节蓝图
     *
     * @param updateReqVO 更新信息
     */
    void updateBlueprint(@Valid BlueprintSaveReqVO updateReqVO);

    /**
     * 删除章节蓝图
     *
     * @param id 编号
     */
    void deleteBlueprint(Long id);

    /**
    * 批量删除章节蓝图
    *
    * @param ids 编号
    */
    void deleteBlueprintListByIds(List<Long> ids);

    /**
     * 获得章节蓝图
     *
     * @param id 编号
     * @return 章节蓝图
     */
    BlueprintDO getBlueprint(Long id);

    /**
     * 获得章节蓝图分页
     *
     * @param pageReqVO 分页查询
     * @return 章节蓝图分页
     */
    PageResult<BlueprintDO> getBlueprintPage(BlueprintPageReqVO pageReqVO);

}