package cn.iocoder.yudao.module.novel.service.characterstatus;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.characterstatus.CharacterStatusDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 角色状态 Service 接口
 *
 * @author Lee
 */
public interface CharacterStatusService {

    /**
     * 创建角色状态
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createCharacterStatus(@Valid CharacterStatusSaveReqVO createReqVO);

    /**
     * 更新角色状态
     *
     * @param updateReqVO 更新信息
     */
    void updateCharacterStatus(@Valid CharacterStatusSaveReqVO updateReqVO);

    /**
     * 删除角色状态
     *
     * @param id 编号
     */
    void deleteCharacterStatus(Long id);

    /**
    * 批量删除角色状态
    *
    * @param ids 编号
    */
    void deleteCharacterStatusListByIds(List<Long> ids);

    /**
     * 获得角色状态
     *
     * @param id 编号
     * @return 角色状态
     */
    CharacterStatusDO getCharacterStatus(Long id);

    /**
     * 获得角色状态分页
     *
     * @param pageReqVO 分页查询
     * @return 角色状态分页
     */
    PageResult<CharacterStatusDO> getCharacterStatusPage(CharacterStatusPageReqVO pageReqVO);

}