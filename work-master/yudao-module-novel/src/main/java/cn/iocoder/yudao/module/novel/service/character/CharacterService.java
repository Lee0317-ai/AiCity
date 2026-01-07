package cn.iocoder.yudao.module.novel.service.character;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.character.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.character.CharacterDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 角色动力学 Service 接口
 *
 * @author Lee
 */
public interface CharacterService {

    /**
     * 创建角色动力学
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createCharacter(@Valid CharacterSaveReqVO createReqVO);

    /**
     * 更新角色动力学
     *
     * @param updateReqVO 更新信息
     */
    void updateCharacter(@Valid CharacterSaveReqVO updateReqVO);

    /**
     * 删除角色动力学
     *
     * @param id 编号
     */
    void deleteCharacter(Long id);

    /**
    * 批量删除角色动力学
    *
    * @param ids 编号
    */
    void deleteCharacterListByIds(List<Long> ids);

    /**
     * 获得角色动力学
     *
     * @param id 编号
     * @return 角色动力学
     */
    CharacterDO getCharacter(Long id);

    /**
     * 获得角色动力学分页
     *
     * @param pageReqVO 分页查询
     * @return 角色动力学分页
     */
    PageResult<CharacterDO> getCharacterPage(CharacterPageReqVO pageReqVO);

}