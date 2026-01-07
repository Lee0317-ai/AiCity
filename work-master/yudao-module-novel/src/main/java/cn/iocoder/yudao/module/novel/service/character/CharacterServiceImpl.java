package cn.iocoder.yudao.module.novel.service.character;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.character.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.character.CharacterDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.character.CharacterMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 角色动力学 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class CharacterServiceImpl implements CharacterService {

    @Resource
    private CharacterMapper characterMapper;

    @Override
    public Long createCharacter(CharacterSaveReqVO createReqVO) {
        // 插入
        CharacterDO character = BeanUtils.toBean(createReqVO, CharacterDO.class);
        characterMapper.insert(character);

        // 返回
        return character.getId();
    }

    @Override
    public void updateCharacter(CharacterSaveReqVO updateReqVO) {
        // 校验存在
        validateCharacterExists(updateReqVO.getId());
        // 更新
        CharacterDO updateObj = BeanUtils.toBean(updateReqVO, CharacterDO.class);
        characterMapper.updateById(updateObj);
    }

    @Override
    public void deleteCharacter(Long id) {
        // 校验存在
        validateCharacterExists(id);
        // 删除
        characterMapper.deleteById(id);
    }

    @Override
        public void deleteCharacterListByIds(List<Long> ids) {
        // 删除
        characterMapper.deleteByIds(ids);
        }


    private void validateCharacterExists(Long id) {
        if (characterMapper.selectById(id) == null) {
            throw exception(CHARACTER_NOT_EXISTS);
        }
    }

    @Override
    public CharacterDO getCharacter(Long id) {
        return characterMapper.selectById(id);
    }

    @Override
    public PageResult<CharacterDO> getCharacterPage(CharacterPageReqVO pageReqVO) {
        return characterMapper.selectPage(pageReqVO);
    }

}