package cn.iocoder.yudao.module.novel.service.blueprint;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.blueprint.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.blueprint.BlueprintDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.blueprint.BlueprintMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 章节蓝图 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class BlueprintServiceImpl implements BlueprintService {

    @Resource
    private BlueprintMapper blueprintMapper;

    @Override
    public Long createBlueprint(BlueprintSaveReqVO createReqVO) {
        // 插入
        BlueprintDO blueprint = BeanUtils.toBean(createReqVO, BlueprintDO.class);
        blueprintMapper.insert(blueprint);

        // 返回
        return blueprint.getId();
    }

    @Override
    public void updateBlueprint(BlueprintSaveReqVO updateReqVO) {
        // 校验存在
        validateBlueprintExists(updateReqVO.getId());
        // 更新
        BlueprintDO updateObj = BeanUtils.toBean(updateReqVO, BlueprintDO.class);
        blueprintMapper.updateById(updateObj);
    }

    @Override
    public void deleteBlueprint(Long id) {
        // 校验存在
        validateBlueprintExists(id);
        // 删除
        blueprintMapper.deleteById(id);
    }

    @Override
        public void deleteBlueprintListByIds(List<Long> ids) {
        // 删除
        blueprintMapper.deleteByIds(ids);
        }


    private void validateBlueprintExists(Long id) {
        if (blueprintMapper.selectById(id) == null) {
            throw exception(BLUEPRINT_NOT_EXISTS);
        }
    }

    @Override
    public BlueprintDO getBlueprint(Long id) {
        return blueprintMapper.selectById(id);
    }

    @Override
    public PageResult<BlueprintDO> getBlueprintPage(BlueprintPageReqVO pageReqVO) {
        return blueprintMapper.selectPage(pageReqVO);
    }

}