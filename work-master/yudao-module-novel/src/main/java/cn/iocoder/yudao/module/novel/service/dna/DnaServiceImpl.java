package cn.iocoder.yudao.module.novel.service.dna;

import cn.hutool.core.collection.CollUtil;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.dna.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.dna.DnaDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.dna.DnaMapper;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 核心DNA Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class DnaServiceImpl implements DnaService {

    @Resource
    private DnaMapper dnaMapper;

    @Override
    public Long createDna(DnaSaveReqVO createReqVO) {
        // 插入
        DnaDO dna = BeanUtils.toBean(createReqVO, DnaDO.class);
        dnaMapper.insert(dna);

        // 返回
        return dna.getId();
    }

    @Override
    public void updateDna(DnaSaveReqVO updateReqVO) {
        // 校验存在
        validateDnaExists(updateReqVO.getId());
        // 更新
        DnaDO updateObj = BeanUtils.toBean(updateReqVO, DnaDO.class);
        dnaMapper.updateById(updateObj);
    }

    @Override
    public void deleteDna(Long id) {
        // 校验存在
        validateDnaExists(id);
        // 删除
        dnaMapper.deleteById(id);
    }

    @Override
        public void deleteDnaListByIds(List<Long> ids) {
        // 删除
        dnaMapper.deleteByIds(ids);
        }


    private void validateDnaExists(Long id) {
        if (dnaMapper.selectById(id) == null) {
            throw exception(DNA_NOT_EXISTS);
        }
    }

    @Override
    public DnaDO getDna(Long id) {
        return dnaMapper.selectById(id);
    }

    @Override
    public PageResult<DnaDO> getDnaPage(DnaPageReqVO pageReqVO) {
        return dnaMapper.selectPage(pageReqVO);
    }

}