package cn.iocoder.yudao.module.novel.service.characterstatus;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.characterstatus.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.characterstatus.CharacterStatusDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.characterstatus.CharacterStatusMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 角色状态 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class CharacterStatusServiceImpl implements CharacterStatusService {

    @Resource
    private CharacterStatusMapper characterStatusMapper;

    @Override
    public Long createCharacterStatus(CharacterStatusSaveReqVO createReqVO) {
        // 插入
        CharacterStatusDO characterStatus = BeanUtils.toBean(createReqVO, CharacterStatusDO.class);
        characterStatusMapper.insert(characterStatus);

        // 返回
        return characterStatus.getId();
    }

    @Override
    public void updateCharacterStatus(CharacterStatusSaveReqVO updateReqVO) {
        // 校验存在
        validateCharacterStatusExists(updateReqVO.getId());
        // 更新
        CharacterStatusDO updateObj = BeanUtils.toBean(updateReqVO, CharacterStatusDO.class);
        characterStatusMapper.updateById(updateObj);
    }

    @Override
    public void deleteCharacterStatus(Long id) {
        // 校验存在
        validateCharacterStatusExists(id);
        // 删除
        characterStatusMapper.deleteById(id);
    }

    @Override
        public void deleteCharacterStatusListByIds(List<Long> ids) {
        // 删除
        characterStatusMapper.deleteByIds(ids);
        }


    private void validateCharacterStatusExists(Long id) {
        if (characterStatusMapper.selectById(id) == null) {
            throw exception(CHARACTER_STATUS_NOT_EXISTS);
        }
    }

    @Override
    public CharacterStatusDO getCharacterStatus(Long id) {
        return characterStatusMapper.selectById(id);
    }

    @Override
    public PageResult<CharacterStatusDO> getCharacterStatusPage(CharacterStatusPageReqVO pageReqVO) {
        return characterStatusMapper.selectPage(pageReqVO);
    }

}