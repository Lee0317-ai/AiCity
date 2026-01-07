package cn.iocoder.yudao.module.novel.service.project;

import cn.hutool.core.collection.CollUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.annotation.Resource;
import org.springframework.validation.annotation.Validated;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;
import cn.iocoder.yudao.module.novel.controller.admin.project.vo.*;
import cn.iocoder.yudao.module.novel.dal.dataobject.project.ProjectDO;
import cn.iocoder.yudao.framework.common.pojo.PageResult;
import cn.iocoder.yudao.framework.common.pojo.PageParam;
import cn.iocoder.yudao.framework.common.util.object.BeanUtils;

import cn.iocoder.yudao.module.novel.dal.mysql.project.ProjectMapper;
import cn.iocoder.yudao.module.novel.service.blueprint.BlueprintService;
import cn.iocoder.yudao.module.novel.service.character.CharacterService;
import cn.iocoder.yudao.module.novel.service.dna.DnaService;
import cn.iocoder.yudao.module.novel.service.plot.PlotService;
import cn.iocoder.yudao.module.novel.service.world.WorldService;

import static cn.iocoder.yudao.framework.common.exception.util.ServiceExceptionUtil.exception;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.convertList;
import static cn.iocoder.yudao.framework.common.util.collection.CollectionUtils.diffList;
import static cn.iocoder.yudao.module.novel.enums.ErrorCodeConstants.*;

/**
 * 小说项目 Service 实现类
 *
 * @author Lee
 */
@Service
@Validated
public class ProjectServiceImpl implements ProjectService {

    @Resource
    private ProjectMapper projectMapper;
    
    @Autowired
    private DnaService dnaService;
    
    @Autowired
    private CharacterService characterService;
    
    @Autowired
    private WorldService worldService;
    
    @Autowired
    private PlotService plotService;
    
    @Autowired
    private BlueprintService blueprintService;
    @Override
    public Long createProject(ProjectSaveReqVO createReqVO) {
        // 插入
        ProjectDO project = BeanUtils.toBean(createReqVO, ProjectDO.class);
        
        // 初始化默认值
        if (project.getCurrentWords() == null) {
            project.setCurrentWords(0);
        }
        if (project.getProgress() == null) {
            project.setProgress(BigDecimal.ZERO);
        }
        if (project.getStatus() == null) {
            project.setStatus(1); // 默认状态：进行中
        }
        if (project.getDnaStatus() == null) {
            project.setDnaStatus(0); // 默认核心DNA状态：未创建
        }
        if (project.getCharacterStatus() == null) {
            project.setCharacterStatus(0); // 默认角色库状态：未创建
        }
        if (project.getWorldStatus() == null) {
            project.setWorldStatus(0); // 默认世界观状态：未创建
        }
        if (project.getPlotStatus() == null) {
            project.setPlotStatus(0); // 默认情节架构状态：未创建
        }
        if (project.getBlueprintStatus() == null) {
            project.setBlueprintStatus(0); // 默认章节蓝图状态：未创建
        }
        if (project.getStartTime() == null) {
            project.setStartTime(LocalDateTime.now()); // 默认开始时间：当前时间
        }
        
        projectMapper.insert(project);

        // 返回
        return project.getId();
    }

    @Override
    public void updateProject(ProjectSaveReqVO updateReqVO) {
        // 校验存在
        validateProjectExists(updateReqVO.getId());
        // 更新
        ProjectDO updateObj = BeanUtils.toBean(updateReqVO, ProjectDO.class);
        projectMapper.updateById(updateObj);
        
        // 重新计算进度
        calculateAndUpdateProgress(updateReqVO.getId());
        
        // 如果状态改为已完成，设置实际完成时间
        if (updateObj.getStatus() != null && updateObj.getStatus() == 2) {
            ProjectDO project = projectMapper.selectById(updateReqVO.getId());
            if (project.getActualEndTime() == null) {
                project.setActualEndTime(LocalDateTime.now());
                projectMapper.updateById(project);
            }
        }
    }

    @Override
    public void deleteProject(Long id) {
        // 校验存在
        validateProjectExists(id);
        // 删除
        projectMapper.deleteById(id);
    }

    @Override
        public void deleteProjectListByIds(List<Long> ids) {
        // 删除
        projectMapper.deleteByIds(ids);
        }


    private void validateProjectExists(Long id) {
        if (projectMapper.selectById(id) == null) {
            throw exception(PROJECT_NOT_EXISTS);
        }
    }

    @Override
    public ProjectDO getProject(Long id) {
        return projectMapper.selectById(id);
    }

    @Override
    public PageResult<ProjectDO> getProjectPage(ProjectPageReqVO pageReqVO) {
        return projectMapper.selectPage(pageReqVO);
    }
    
     @Override
    @Transactional(rollbackFor = Exception.class)
    public void updateProgress(Long projectId, Integer chapterId, Integer newWordCount) {
        ProjectDO project = projectMapper.selectById(projectId);
        if (project == null) {
            throw exception(PROJECT_NOT_EXISTS);
        }
        
        // 更新当前字数
        Integer currentWords = project.getCurrentWords() != null ? project.getCurrentWords() : 0;
        project.setCurrentWords(currentWords + newWordCount);
        
        // 更新当前章节
        project.setCurrentChapter(chapterId);
        
        // 更新最后创作时间
        project.setLastChapterTime(LocalDateTime.now());
        
        // 计算进度
        calculateAndUpdateProgress(projectId);
        
        // 更新数据
        projectMapper.updateById(project);
    }
    
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void updateElementStatus(Long projectId, String elementType, Integer status) {
        ProjectDO project = projectMapper.selectById(projectId);
        if (project == null) {
            throw exception(PROJECT_NOT_EXISTS);
        }
        
        switch (elementType) {
            case "dna":
                project.setDnaStatus(status);
                break;
            case "character":
                project.setCharacterStatus(status);
                break;
            case "world":
                project.setWorldStatus(status);
                break;
            case "plot":
                project.setPlotStatus(status);
                break;
            case "blueprint":
                project.setBlueprintStatus(status);
                break;
            default:
                throw exception(UNSUPPORTED_ELEMENT_TYPE);
        }
        
        projectMapper.updateById(project);
    }
    
    @Override
    public Map<String, Object> getProjectOverview(Long projectId) {
        Map<String, Object> overview = new HashMap<>();
        
        ProjectDO project = projectMapper.selectById(projectId);
        if (project == null) {
            throw exception(PROJECT_NOT_EXISTS);
        }
        
        // 基本信息
        overview.put("project", project);
        
        // 创作元素完成度
        int totalElements = 5;
        int completedElements = 0;
        if (project.getDnaStatus() != null && project.getDnaStatus() >= 2) completedElements++;
        if (project.getCharacterStatus() != null && project.getCharacterStatus() >= 2) completedElements++;
        if (project.getWorldStatus() != null && project.getWorldStatus() >= 2) completedElements++;
        if (project.getPlotStatus() != null && project.getPlotStatus() >= 2) completedElements++;
        if (project.getBlueprintStatus() != null && project.getBlueprintStatus() >= 2) completedElements++;
        
        overview.put("elementProgress", (completedElements * 100) / totalElements);
        overview.put("completedElements", completedElements);
        overview.put("totalElements", totalElements);
        
        // 章节统计
        overview.put("currentChapter", project.getCurrentChapter());
        overview.put("totalChapters", project.getTotalChapters());
        
        // 进度信息
        overview.put("wordCount", project.getCurrentWords());
        overview.put("targetWords", project.getTargetWords());
        overview.put("progress", project.getProgress());
        
        return overview;
    }
    
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void calculateAndUpdateProgress(Long projectId) {
        ProjectDO project = projectMapper.selectById(projectId);
        if (project == null) {
            throw exception(PROJECT_NOT_EXISTS);
        }
        
        Integer targetWords = project.getTargetWords();
        Integer currentWords = project.getCurrentWords();
        
        if (targetWords != null && targetWords > 0 && currentWords != null) {
            BigDecimal progress = new BigDecimal(currentWords)
                .divide(new BigDecimal(targetWords), 4, RoundingMode.HALF_UP)
                .multiply(new BigDecimal(100))
                .setScale(2, RoundingMode.HALF_UP);
            
            project.setProgress(progress);
            
            // 如果进度达到100%，更新状态为已完成
            if (progress.compareTo(new BigDecimal(100)) >= 0) {
                project.setStatus(2); // 已完成
            }
            
            projectMapper.updateById(project);
        }
    }
}