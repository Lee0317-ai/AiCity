package cn.iocoder.yudao.module.novel.service.dna;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.dna.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.dna.DnaDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 核心DNA Service 接口
 *
 * @author Lee
 */
public interface DnaService {

    /**
     * 创建核心DNA
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createDna(@Valid DnaSaveReqVO createReqVO);

    /**
     * 更新核心DNA
     *
     * @param updateReqVO 更新信息
     */
    void updateDna(@Valid DnaSaveReqVO updateReqVO);

    /**
     * 删除核心DNA
     *
     * @param id 编号
     */
    void deleteDna(Long id);

    /**
    * 批量删除核心DNA
    *
    * @param ids 编号
    */
    void deleteDnaListByIds(List<Long> ids);

    /**
     * 获得核心DNA
     *
     * @param id 编号
     * @return 核心DNA
     */
    DnaDO getDna(Long id);

    /**
     * 获得核心DNA分页
     *
     * @param pageReqVO 分页查询
     * @return 核心DNA分页
     */
    PageResult<DnaDO> getDnaPage(DnaPageReqVO pageReqVO);

}