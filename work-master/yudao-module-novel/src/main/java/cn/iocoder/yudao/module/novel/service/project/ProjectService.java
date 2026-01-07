package cn.iocoder.yudao.module.novel.service.project;

import java.util.*;
import jakarta.validation.*;
import cn.iocoder.yudao.module.novel.controller.admin.project.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.project.ProjectDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;

/**
 * 小说项目 Service 接口
 *
 * @author Lee
 */
public interface ProjectService {

    /**
     * 创建小说项目
     *
     * @param createReqVO 创建信息
     * @return 编号
     */
    Long createProject(@Valid ProjectSaveReqVO createReqVO);

    /**
     * 更新小说项目
     *
     * @param updateReqVO 更新信息
     */
    void updateProject(@Valid ProjectSaveReqVO updateReqVO);

    /**
     * 删除小说项目
     *
     * @param id 编号
     */
    void deleteProject(Long id);

    /**
    * 批量删除小说项目
    *
    * @param ids 编号
    */
    void deleteProjectListByIds(List<Long> ids);

    /**
     * 获得小说项目
     *
     * @param id 编号
     * @return 小说项目
     */
    ProjectDO getProject(Long id);

    /**
     * 获得小说项目分页
     *
     * @param pageReqVO 分页查询
     * @return 小说项目分页
     */
    PageResult<ProjectDO> getProjectPage(ProjectPageReqVO pageReqVO);
    
    /**
     * 更新项目进度
     */
    void updateProgress(Long projectId, Integer chapterId, Integer newWordCount);
    
    /**
     * 更新创作元素状态
     */
    void updateElementStatus(Long projectId, String elementType, Integer status);
    
    /**
     * 获取项目创作状态概览
     */
    Map<String, Object> getProjectOverview(Long projectId);
    
    /**
     * 计算并更新进度百分比
     */
    void calculateAndUpdateProgress(Long projectId);
}