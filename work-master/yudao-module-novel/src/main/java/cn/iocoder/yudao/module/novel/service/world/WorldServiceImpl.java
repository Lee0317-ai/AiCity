package cn.iocoder.yudao.module.novel.service.world;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.world.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.world.WorldDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.world.WorldMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 世界观 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class WorldServiceImpl implements WorldService {

    @Resource
    private WorldMapper worldMapper;

    @Override
    public Long createWorld(WorldSaveReqVO createReqVO) {
        // 插入
        WorldDO world = BeanUtils.toBean(createReqVO, WorldDO.class);
        worldMapper.insert(world);

        // 返回
        return world.getId();
    }

    @Override
    public void updateWorld(WorldSaveReqVO updateReqVO) {
        // 校验存在
        validateWorldExists(updateReqVO.getId());
        // 更新
        WorldDO updateObj = BeanUtils.toBean(updateReqVO, WorldDO.class);
        worldMapper.updateById(updateObj);
    }

    @Override
    public void deleteWorld(Long id) {
        // 校验存在
        validateWorldExists(id);
        // 删除
        worldMapper.deleteById(id);
    }

    @Override
        public void deleteWorldListByIds(List<Long> ids) {
        // 删除
        worldMapper.deleteByIds(ids);
        }


    private void validateWorldExists(Long id) {
        if (worldMapper.selectById(id) == null) {
            throw exception(WORLD_NOT_EXISTS);
        }
    }

    @Override
    public WorldDO getWorld(Long id) {
        return worldMapper.selectById(id);
    }

    @Override
    public PageResult<WorldDO> getWorldPage(WorldPageReqVO pageReqVO) {
        return worldMapper.selectPage(pageReqVO);
    }

}