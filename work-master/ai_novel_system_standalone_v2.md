# AI 交流小说生成系统 - 独立模块集成规划 (V2)

## 1. 现有系统分析

### 1.1 Yudao 框架概述

Yudao 是一个基于 Java Spring Boot + Vue3 的现代化开发框架，具备以下特点：

- **后端**：Java Spring Boot，采用分层架构，包含 controller、service、model 等标准结构
- **前端**：Vue3 + TypeScript + Vite，使用 Element Plus 组件库
- **数据库**：MySQL，已设计完善的数据模型
- **AI 模块**：独立的 AI 模块，提供 AI 图像生成、AI 写作等 API
- **标准字段**：所有表都包含 creator、create_time、updater、update_time、deleted、tenant_id 字段

## 2. 集成架构设计

### 2.1 整体架构

```
┌───────────────────────────────────────────────────────────────────────┐
│                              前端应用层                                │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │
│  │  小说首页  │  │  创意构思  │  │  核心DNA   │  │  角色动力学     │   │
│  └───────────┘  └───────────┘  └───────────┘  └───────────────────┘   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │
│  │  世界观构建  │  │  情节架构  │  │  章节蓝图  │  │  章节创作       │   │
│  └───────────┘  └───────────┘  └───────────┘  └───────────────────┘   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │
│  │  章节摘要  │  │  全局摘要  │  │  角色状态  │  │  修改润色与审阅  │   │
│  └───────────┘  └───────────┘  └───────────┘  └───────────────────┘   │
└───────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌───────────────────────────────────────────────────────────────────────┐
│                              后端服务层                                │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │
│  │  小说API   │  │  业务逻辑  │  │  AI模块调用│  │  用户管理调用  │   │
│  └───────────┘  └───────────┘  └───────────┘  └───────────────────┘   │
└───────────────────────────────────────────────────────────────────────┘
                                  │
                  ┌───────────────┴───────────────┐
                  │                               │
                  ▼                               ▼
┌─────────────────────────────────┐ ┌─────────────────────────────────┐
│          AI 服务模块            │ │         用户管理模块           │
│  ┌───────────┐  ┌───────────┐  │ │  ┌───────────┐  ┌───────────┐  │
│  │  模型管理  │  │  AI调用  │  │ │  │  用户认证  │  │  权限管理  │  │
│  └───────────┘  └───────────┘  │ │  └───────────┘  └───────────┘  │
└─────────────────────────────────┘ └─────────────────────────────────┘
                                  │
                                  ▼
┌───────────────────────────────────────────────────────────────────────┐
│                              数据存储层                                │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │
│  │  小说数据  │  │  用户数据  │  │  AI模型数据│  │  系统配置数据  │   │
│  └───────────┘  └───────────┘  └───────────┘  └───────────────────┘   │
└───────────────────────────────────────────────────────────────────────┘
```

### 2.2 创作流程图

```
┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
│   创意构思阶段    │────▶│   核心DNA创建     │────▶│   角色动力学     │
└───────────────────┘     └───────────────────┘     └───────────────────┘
          │                         │                         │
          ▼                         ▼                         ▼
┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
│   小说世界观构建   │────▶│   小说情节架构    │────▶│   章节蓝图创建    │
└───────────────────┘     └───────────────────┘     └───────────────────┘
          │                         │                         │
          └─────────────────────────┴─────────────────────────┘
                                        │
                                        ▼
┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
│   章节创作阶段    │────▶│   章节摘要生成    │────▶│   全局摘要更新    │
└───────────────────┘     └───────────────────┘     └───────────────────┘
          │                         │                         │
          ▼                         ▼                         ▼
┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
│   角色状态更新    │────▶│   下章内容生成    │────▶│   修改润色阶段    │
└───────────────────┘     └───────────────────┘     └───────────────────┘
          │                         │                         │
          └─────────────────────────┴─────────────────────────┘
                                        │
                                        ▼
                              ┌───────────────────┐
                              │   小说发布阶段    │
                              └───────────────────┘
```

## 3. 后端集成方案

### 3.1 目录结构设计

```
└── yudao-server/src/main/java/cn/iocoder/yudao/server/
    ├── controller/               # 控制器层
    │   └── novel/                # 小说生成控制器（独立模块）
    │       ├── NovelController.java           # 小说项目控制器
    │       ├── IdeaController.java            # 创意构思控制器
    │       ├── DNAController.java             # 核心DNA控制器
    │       ├── CharacterController.java       # 角色动力学控制器
    │       ├── WorldController.java           # 世界观控制器
    │       ├── PlotController.java            # 情节架构控制器
    │       ├── BlueprintController.java       # 章节蓝图控制器
    │       ├── ChapterController.java         # 章节创作控制器
    │       ├── SummaryController.java         # 摘要控制器
    │       ├── CharacterStatusController.java # 角色状态控制器
    │       └── ReviewController.java          # 审阅修改控制器
    ├── service/                  # 服务层
    │   └── novel/                # 小说生成服务（独立模块）
    │       ├── NovelService.java              # 小说项目服务
    │       ├── IdeaService.java               # 创意构思服务
    │       ├── DNAService.java                # 核心DNA服务
    │       ├── CharacterService.java          # 角色动力学服务
    │       ├── WorldService.java              # 世界观服务
    │       ├── PlotService.java               # 情节架构服务
    │       ├── BlueprintService.java          # 章节蓝图服务
    │       ├── ChapterService.java            # 章节创作服务
    │       ├── SummaryService.java            # 摘要服务
    │       ├── CharacterStatusService.java    # 角色状态服务
    │       ├── ReviewService.java             # 审阅修改服务
    │       └── ai/                           # AI 模块调用服务
    │           └── AINovelService.java        # 调用 AI 模块的服务
    ├── model/entity/             # 实体层
    │   └── novel/                # 小说生成实体（独立模块）
    │       ├── NovelProject.java              # 小说项目实体
    │       ├── NovelIdea.java                 # 创意构思实体
    │       ├── NovelDNA.java                  # 核心DNA实体
    │       ├── NovelCharacter.java            # 角色动力学实体
    │       ├── NovelWorld.java                # 世界观实体
    │       ├── NovelPlot.java                 # 情节架构实体
    │       ├── NovelBlueprint.java            # 章节蓝图实体
    │       ├── NovelChapter.java              # 章节实体
    │       ├── NovelSummary.java              # 章节摘要实体
    │       ├── NovelGlobalSummary.java        # 全局摘要实体
    │       ├── NovelCharacterStatus.java      # 角色状态实体
    │       └── NovelReview.java               # 审阅修改实体
    ├── model/vo/                 # VO 层
    │   └── novel/                # 小说生成 VO（独立模块）
    │       ├── NovelProjectVO.java            # 小说项目 VO
    │       ├── NovelIdeaVO.java               # 创意构思 VO
    │       ├── NovelDNAVO.java                # 核心DNA VO
    │       ├── NovelCharacterVO.java          # 角色动力学 VO
    │       ├── NovelWorldVO.java              # 世界观 VO
    │       ├── NovelPlotVO.java               # 情节架构 VO
    │       ├── NovelBlueprintVO.java          # 章节蓝图 VO
    │       ├── NovelChapterVO.java            # 章节 VO
    │       ├── NovelSummaryVO.java            # 章节摘要 VO
    │       ├── NovelGlobalSummaryVO.java      # 全局摘要 VO
    │       ├── NovelCharacterStatusVO.java    # 角色状态 VO
    │       └── NovelReviewVO.java             # 审阅修改 VO
    └── config/                   # 配置类
        └── novel/                # 小说生成配置（独立模块）
            └── NovelConfig.java               # 小说生成配置
```

## 4. 数据库设计

### 4.1 小说项目表（novel_project）

```sql
CREATE TABLE `novel_project` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '项目ID',
  `name` varchar(100) NOT NULL COMMENT '项目名称',
  `title` varchar(100) DEFAULT NULL COMMENT '小说书名',
  `logline` varchar(255) DEFAULT NULL COMMENT '一句话爆梗',
  `genre` varchar(50) NOT NULL COMMENT '小说类型',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '状态：1-进行中，2-已完成，3-暂停',
  `target_words` int(11) NOT NULL DEFAULT '80000' COMMENT '目标字数',
  `current_words` int(11) NOT NULL DEFAULT '0' COMMENT '当前字数',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_status` (`status`),
  KEY `idx_deleted` (`deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='小说项目表';
```

### 4.2 核心DNA表（novel_dna）

```sql
CREATE TABLE `novel_dna` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT 'DNA ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `story_dna` text NOT NULL COMMENT '故事核心DNA',
  `protagonist` text DEFAULT NULL COMMENT '主角设定',
  `core_conflict` text DEFAULT NULL COMMENT '核心冲突',
  `story_direction` text DEFAULT NULL COMMENT '故事走向',
  `emotional_tone` varchar(50) DEFAULT NULL COMMENT '情感基调',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_dna_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='核心DNA表';
```

### 4.3 角色动力学表（novel_character）

```sql
CREATE TABLE `novel_character` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `name` varchar(50) NOT NULL COMMENT '角色名称',
  `type` varchar(50) DEFAULT NULL COMMENT '角色类型',
  `description` text DEFAULT NULL COMMENT '角色描述',
  `background` text DEFAULT NULL COMMENT '角色背景',
  `personality` text DEFAULT NULL COMMENT '性格特征',
  `appearance` text DEFAULT NULL COMMENT '外貌特征',
  `relationships` json DEFAULT NULL COMMENT '角色关系，JSON格式',
  `dynamics_triangle` json DEFAULT NULL COMMENT '动力学三角：表面追求、深层渴望、灵魂需求',
  `core_conflict` json DEFAULT NULL COMMENT '核心冲突网',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_character_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色动力学表';
```

### 4.4 世界观表（novel_world）

```sql
CREATE TABLE `novel_world` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '世界观ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `name` varchar(100) NOT NULL COMMENT '世界观名称',
  `physical_rules` text DEFAULT NULL COMMENT '物理/法则维度',
  `social_structure` text DEFAULT NULL COMMENT '社会/权力维度',
  `visual_symbols` text DEFAULT NULL COMMENT '表象/符号维度',
  `abnormal_anchors` text DEFAULT NULL COMMENT '异常锚点',
  `resource_allocation` text DEFAULT NULL COMMENT '资源分配逻辑',
  `absolute_taboo` text DEFAULT NULL COMMENT '绝对禁忌',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_world_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='世界观表';
```

### 4.5 情节架构表（novel_plot）

```sql
CREATE TABLE `novel_plot` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '情节架构ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `title` varchar(100) NOT NULL COMMENT '标题',
  `structure_type` varchar(50) DEFAULT NULL COMMENT '结构类型：three_act-三幕式，hero_journey-英雄之旅等',
  `content` text DEFAULT NULL COMMENT '情节内容',
  `plot_points` json DEFAULT NULL COMMENT '关键情节点，JSON格式',
  `emotional_curve` json DEFAULT NULL COMMENT '情感曲线，JSON格式',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_plot_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='情节架构表';
```

### 4.6 章节蓝图表（novel_blueprint）

```sql
CREATE TABLE `novel_blueprint` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '蓝图ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `chapter_number` int(11) NOT NULL COMMENT '章节编号',
  `title` varchar(100) NOT NULL COMMENT '章节标题',
  `core_function` text DEFAULT NULL COMMENT '核心作用',
  `rhythm_index` json DEFAULT NULL COMMENT '节奏指标，JSON格式',
  `plot_points` json DEFAULT NULL COMMENT '情节要点，JSON格式',
  `character_ids` varchar(255) DEFAULT NULL COMMENT '涉及角色ID，逗号分隔',
  `scene_settings` json DEFAULT NULL COMMENT '场景设置，JSON格式',
  `foreshadowing` json DEFAULT NULL COMMENT '埋设伏笔，JSON格式',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_chapter_number` (`chapter_number`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_blueprint_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='章节蓝图表';
```

### 4.7 章节表（novel_chapter）

```sql
CREATE TABLE `novel_chapter` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '章节ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `blueprint_id` bigint(20) DEFAULT NULL COMMENT '关联蓝图ID',
  `chapter_number` int(11) NOT NULL COMMENT '章节编号',
  `title` varchar(100) NOT NULL COMMENT '章节标题',
  `content` longtext DEFAULT NULL COMMENT '章节内容',
  `word_count` int(11) NOT NULL DEFAULT '0' COMMENT '章节字数',
  `ai_generated` tinyint(4) NOT NULL DEFAULT '0' COMMENT '是否AI生成：1-是，0-否',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '状态：1-草稿，2-已发布',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_blueprint_id` (`blueprint_id`),
  KEY `idx_chapter_number` (`chapter_number`),
  KEY `idx_status` (`status`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_chapter_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_chapter_blueprint` FOREIGN KEY (`blueprint_id`) REFERENCES `novel_blueprint` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='章节表';
```

### 4.8 章节摘要表（novel_summary）

```sql
CREATE TABLE `novel_summary` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '摘要ID',
  `chapter_id` bigint(20) NOT NULL COMMENT '章节ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `content` text NOT NULL COMMENT '摘要内容',
  `keywords` varchar(255) DEFAULT NULL COMMENT '关键词，逗号分隔',
  `core_events` json DEFAULT NULL COMMENT '核心事件，JSON格式',
  `character_changes` json DEFAULT NULL COMMENT '角色变化，JSON格式',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_chapter_id` (`chapter_id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_summary_chapter` FOREIGN KEY (`chapter_id`) REFERENCES `novel_chapter` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_summary_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='章节摘要表';
```

### 4.9 全局摘要表（novel_global_summary）

```sql
CREATE TABLE `novel_global_summary` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '全局摘要ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `content` text NOT NULL COMMENT '摘要内容',
  `current_chapter` int(11) NOT NULL DEFAULT '0' COMMENT '当前章节',
  `story_progress` decimal(5,2) NOT NULL DEFAULT '0.00' COMMENT '故事进度（百分比）',
  `core_plotlines` json DEFAULT NULL COMMENT '核心情节线，JSON格式',
  `character_arcs` json DEFAULT NULL COMMENT '角色弧线，JSON格式',
  `unresolved_conflicts` json DEFAULT NULL COMMENT '未解决冲突，JSON格式',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_project_id` (`project_id`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_global_summary_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='全局摘要表';
```

### 4.10 角色状态表（novel_character_status）

```sql
CREATE TABLE `novel_character_status` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '角色状态ID',
  `character_id` bigint(20) NOT NULL COMMENT '角色ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `current_status` text DEFAULT NULL COMMENT '当前状态',
  `status_history` json DEFAULT NULL COMMENT '状态历史，JSON格式',
  `chapter_number` int(11) NOT NULL COMMENT '章节编号',
  `location` varchar(100) DEFAULT NULL COMMENT '当前位置',
  `emotional_state` varchar(50) DEFAULT NULL COMMENT '情绪状态',
  `relationships` json DEFAULT NULL COMMENT '当前关系状态，JSON格式',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_character_id` (`character_id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_chapter_number` (`chapter_number`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_character_status_character` FOREIGN KEY (`character_id`) REFERENCES `novel_character` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_character_status_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色状态表';
```

### 4.11 审阅修改表（novel_review）

```sql
CREATE TABLE `novel_review` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '审阅ID',
  `chapter_id` bigint(20) NOT NULL COMMENT '章节ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `type` varchar(50) NOT NULL COMMENT '审阅类型：devil-魔鬼编辑，humanize-文风拟合',
  `original_content` text DEFAULT NULL COMMENT '原始内容',
  `optimized_content` text DEFAULT NULL COMMENT '优化后内容',
  `suggestions` json DEFAULT NULL COMMENT '审阅建议，JSON格式',
  `status` varchar(50) NOT NULL DEFAULT 'pending' COMMENT '状态：pending-待处理，resolved-已解决，ignored-已忽略',
  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT '0' COMMENT '租户编号',
  PRIMARY KEY (`id`),
  KEY `idx_chapter_id` (`chapter_id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_type` (`type`),
  KEY `idx_status` (`status`),
  KEY `idx_tenant_id` (`tenant_id`),
  KEY `idx_deleted` (`deleted`),
  CONSTRAINT `fk_novel_review_chapter` FOREIGN KEY (`chapter_id`) REFERENCES `novel_chapter` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_review_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='审阅修改表';
```

## 5. 前端集成方案

### 5.1 目录结构设计

```
└── yudao-ui/src/
    ├── api/                      # API 层
    │   └── novel/                # 小说生成 API（独立模块）
    │       ├── index.ts               # API 入口
    │       ├── novel.ts               # 小说项目 API
    │       ├── idea.ts                # 创意构思 API
    │       ├── dna.ts                 # 核心DNA API
    │       ├── character.ts           # 角色动力学 API
    │       ├── world.ts               # 世界观 API
    │       ├── plot.ts                # 情节架构 API
    │       ├── blueprint.ts           # 章节蓝图 API
    │       ├── chapter.ts             # 章节创作 API
    │       ├── summary.ts             # 摘要 API
    │       ├── characterStatus.ts     # 角色状态 API
    │       └── review.ts              # 审阅修改 API
    ├── components/ai/
    │   └── novel/                # 小说生成组件（独立模块）
    │       ├── DNAGenerator.vue         # 核心DNA生成组件
    │       ├── CharacterGenerator.vue   # 角色动力学生成组件
    │       ├── WorldGenerator.vue       # 世界观生成组件
    │       ├── PlotGenerator.vue        # 情节架构生成组件
    │       ├── BlueprintGenerator.vue   # 章节蓝图生成组件
    │       ├── ChapterGenerator.vue     # 章节生成组件
    │       └── ReviewPanel.vue          # 审阅修改面板
    ├── views/novel/              # 视图层
    │   ├── index.vue                  # 小说生成首页
    │   ├── project/                   # 小说项目管理
    │   │   ├── index.vue              # 项目列表
    │   │   └── edit.vue               # 项目编辑
    │   ├── idea/                      # 创意构思
    │   │   ├── index.vue              # 创意列表
    │   │   └── generate.vue           # 创意生成
    │   ├── dna/                       # 核心DNA
    │   │   ├── index.vue              # DNA列表
    │   │   └── generate.vue           # DNA生成
    │   ├── character/                 # 角色动力学
    │   │   ├── index.vue              # 角色列表
    │   │   └── generate.vue           # 角色生成
    │   ├── world/                     # 世界观
    │   │   ├── index.vue              # 世界观列表
    │   │   └── generate.vue           # 世界观生成
    │   ├── plot/                      # 情节架构
    │   │   ├── index.vue              # 情节列表
    │   │   └── generate.vue           # 情节生成
    │   ├── blueprint/                 # 章节蓝图
    │   │   ├── index.vue              # 蓝图列表
    │   │   └── generate.vue           # 蓝图生成
    │   ├── chapter/                   # 章节创作
    │   │   ├── index.vue              # 章节列表
    │   │   └── edit.vue               # 章节编辑
    │   ├── summary/                   # 摘要管理
    │   │   ├── index.vue              # 摘要列表
    │   │   └── generate.vue           # 摘要生成
    │   ├── characterStatus/           # 角色状态
    │   │   ├── index.vue              # 状态列表
    │   │   └── edit.vue               # 状态编辑
    │   └── review/                    # 审阅修改
    │       ├── index.vue              # 审阅列表
    │       └── edit.vue               # 审阅编辑
    └── utils/                     # 工具层
        └── novel/                # 小说生成工具（独立模块）
            ├── constants.ts           # 常量定义
            └── utils.ts               # 工具函数
```

### 5.2 路由设计

```typescript
// src/router/index.ts
import { RouteRecordRaw } from 'vue-router'

const novelRoutes: RouteRecordRaw[] = [
  {
    path: '/novel',
    name: 'Novel',
    component: () => import('@/layout/Layout.vue'),
    meta: {
      title: '小说创作',
      icon: 'icon-book',
      permissions: ['novel:view']
    },
    children: [
      {
        path: 'index',
        name: 'NovelIndex',
        component: () => import('@/views/novel/index.vue'),
        meta: {
          title: '小说首页',
          permissions: ['novel:index:view']
        }
      },
      {
        path: 'project',
        name: 'NovelProject',
        component: () => import('@/views/novel/project/index.vue'),
        meta: {
          title: '项目管理',
          permissions: ['novel:project:view']
        }
      },
      {
        path: 'idea',
        name: 'NovelIdea',
        component: () => import('@/views/novel/idea/index.vue'),
        meta: {
          title: '创意构思',
          permissions: ['novel:idea:view']
        }
      },
      {
        path: 'dna',
        name: 'NovelDNA',
        component: () => import('@/views/novel/dna/index.vue'),
        meta: {
          title: '核心DNA',
          permissions: ['novel:dna:view']
        }
      },
      {
        path: 'character',
        name: 'NovelCharacter',
        component: () => import('@/views/novel/character/index.vue'),
        meta: {
          title: '角色动力学',
          permissions: ['novel:character:view']
        }
      },
      {
        path: 'world',
        name: 'NovelWorld',
        component: () => import('@/views/novel/world/index.vue'),
        meta: {
          title: '世界观',
          permissions: ['novel:world:view']
        }
      },
      {
        path: 'plot',
        name: 'NovelPlot',
        component: () => import('@/views/novel/plot/index.vue'),
        meta: {
          title: '情节架构',
          permissions: ['novel:plot:view']
        }
      },
      {
        path: 'blueprint',
        name: 'NovelBlueprint',
        component: () => import('@/views/novel/blueprint/index.vue'),
        meta: {
          title: '章节蓝图',
          permissions: ['novel:blueprint:view']
        }
      },
      {
        path: 'chapter',
        name: 'NovelChapter',
        component: () => import('@/views/novel/chapter/index.vue'),
        meta: {
          title: '章节创作',
          permissions: ['novel:chapter:view']
        }
      },
      {
        path: 'summary',
        name: 'NovelSummary',
        component: () => import('@/views/novel/summary/index.vue'),
        meta: {
          title: '摘要管理',
          permissions: ['novel:summary:view']
        }
      },
      {
        path: 'characterStatus',
        name: 'NovelCharacterStatus',
        component: () => import('@/views/novel/characterStatus/index.vue'),
        meta: {
          title: '角色状态',
          permissions: ['novel:characterStatus:view']
        }
      },
      {
        path: 'review',
        name: 'NovelReview',
        component: () => import('@/views/novel/review/index.vue'),
        meta: {
          title: '审阅修改',
          permissions: ['novel:review:view']
        }
      }
    ]
  }
]

// 将小说路由添加到主路由中
const routes: RouteRecordRaw[] = [
  // 其他路由...
  ...novelRoutes
]
```

## 6. 核心服务实现

### 6.1 核心DNA服务

```java
public interface DNAService {
    /**
     * 生成核心DNA
     */
    NovelDNARespVO generateDNA(NovelDNAReqVO reqVO);

    /**
     * 获取DNA详情
     */
    NovelDNARespVO getDNADetail(Long id);

    /**
     * 更新DNA
     */
    Boolean updateDNA(NovelDNAUpdateReqVO reqVO);

    // 其他DNA相关方法...
}
```

### 6.2 章节创作服务

```java
public interface ChapterService {
    /**
     * 生成章节内容
     */
    NovelChapterRespVO generateChapterContent(NovelChapterGenerateReqVO reqVO);

    /**
     * 保存章节
     */
    Boolean saveChapter(NovelChapterSaveReqVO reqVO);

    /**
     * 生成章节摘要
     */
    NovelSummaryRespVO generateChapterSummary(Long chapterId);

    /**
     * 更新全局摘要
     */
    Boolean updateGlobalSummary(Long projectId);

    /**
     * 更新角色状态
     */
    Boolean updateCharacterStatus(Long chapterId);

    /**
     * 生成下一章内容
     */
    NovelChapterRespVO generateNextChapter(Long projectId, Integer currentChapterNumber);

    // 其他章节相关方法...
}
```

### 6.3 摘要服务

```java
public interface SummaryService {
    /**
     * 生成章节摘要
     */
    NovelSummaryRespVO generateSummary(NovelSummaryGenerateReqVO reqVO);

    /**
     * 获取章节摘要
     */
    NovelSummaryRespVO getChapterSummary(Long chapterId);

    /**
     * 获取全局摘要
     */
    NovelGlobalSummaryRespVO getGlobalSummary(Long projectId);

    /**
     * 更新全局摘要
     */
    Boolean updateGlobalSummary(NovelGlobalSummaryUpdateReqVO reqVO);

    // 其他摘要相关方法...
}
```

### 6.4 角色状态服务

```java
public interface CharacterStatusService {
    /**
     * 更新角色状态
     */
    Boolean updateCharacterStatus(NovelCharacterStatusUpdateReqVO reqVO);

    /**
     * 获取角色当前状态
     */
    NovelCharacterStatusRespVO getCharacterCurrentStatus(Long characterId, Long projectId);

    /**
     * 获取角色状态历史
     */
    List<NovelCharacterStatusRespVO> getCharacterStatusHistory(Long characterId, Long projectId);

    // 其他角色状态相关方法...
}
```

## 7. 开发计划

### 7.1 第一阶段：核心功能开发（3-4周）

| 任务 | 负责人 | 时间 | 描述 |
|------|--------|------|------|
| 数据库设计 | 后端开发 | 1周 | 设计并创建所有小说相关数据库表，包含标准字段 |
| 后端 API 开发 | 后端开发 | 3周 | 开发所有小说生成相关 API，包括核心DNA、角色动力学、世界观、情节架构、章节蓝图、章节创作、摘要生成、角色状态更新等 |
| AI 模块调用集成 | 后端开发 | 1周 | 实现通过 API 调用现有 AI 模块，支持所有小说生成功能 |
| 前端页面开发 | 前端开发 | 3周 | 开发所有小说生成相关页面，包括核心DNA、角色动力学、世界观、情节架构、章节蓝图、章节创作等 |

### 7.2 第二阶段：功能完善与测试（2-3周）

| 任务 | 负责人 | 时间 | 描述 |
|------|--------|------|------|
| 功能优化 | 前后端开发 | 1-2周 | 优化现有功能，提升用户体验，完善创作流程 |
| 系统测试 | 测试人员 | 1-2周 | 进行功能测试、性能测试、安全测试 |
| Bug 修复 | 前后端开发 | 1周 | 修复测试中发现的 Bug |

### 7.3 第三阶段：上线与运营（1周）

| 任务 | 负责人 | 时间 | 描述 |
|------|--------|------|------|
| 部署上线 | 运维人员 | 1天 | 部署系统到生产环境 |
| 文档编写 | 技术文档 | 2天 | 编写用户手册和技术文档 |
| 运营推广 | 运营人员 | 1周 | 进行系统推广和用户培训 |

## 8. 系统特点

### 8.1 完整性

- 覆盖小说创作全流程：从创意构思到章节发布
- 完整的创作流程：核心DNA->角色动力学->世界观->情节架构->章节蓝图->章节创作->摘要生成->角色状态更新->下章生成
- 支持小说项目的完整生命周期管理

### 8.2 独立性

- 作为独立模块开发，不依赖 AI 模块内部实现
- 通过 API 调用 AI 模块，保持松耦合关系
- 可以独立部署和维护

### 8.3 智能性

- AI 辅助创作，提高创作效率
- 自动生成章节摘要和全局摘要
- 自动更新角色状态
- 基于上下文自动生成下一章内容

### 8.4 易用性

- 直观的用户界面，操作简单易用
- 实时的 AI 生成反馈
- 自动保存功能，避免数据丢失

## 9. 风险评估与应对策略

### 9.1 技术风险

| 风险类型 | 风险描述 | 应对策略 |
|----------|----------|----------|
| AI 模块依赖 | 依赖现有 AI 模块的稳定性 | 1. 添加重试机制；2. 实现降级策略；3. 监控 AI 模块状态 |
| 性能问题 | AI 调用耗时较长，影响用户体验 | 1. 异步调用设计；2. WebSocket 实时返回结果；3. 优化 AI 提示词 |
| 数据一致性 | 分布式系统中的数据一致性问题 | 1. 使用事务管理；2. 实现最终一致性；3. 添加数据校验机制 |

### 9.2 业务风险

| 风险类型 | 风险描述 | 应对策略 |
|----------|----------|----------|
| 用户接受度 | 用户可能不习惯 AI 辅助创作方式 | 1. 提供详细的使用教程；2. 允许用户选择是否使用 AI 功能；3. 提供丰富的手动编辑功能 |
| 内容质量 | AI 生成内容可能不符合用户预期 | 1. 提供内容调整和编辑功能；2. 优化 AI 提示词；3. 建立内容质量评估机制 |
| 版权问题 | AI 生成内容的版权归属不明确 | 1. 在用户协议中明确版权归属；2. 提供版权保护建议；3. 支持作品版权登记 |

## 10. 结论

通过将 AI 交流小说生成系统设计为独立模块，并添加完整的创作流程和标准字段，我们可以充分利用现有 Yudao 框架的优势，同时保持系统的独立性和可扩展性。该集成方案采用了松耦合的设计原则，通过 API 调用现有 AI 模块，避免了直接依赖，便于后续维护和扩展。

该集成方案具有以下优势：
1. **完整的创作流程**：覆盖从创意构思到章节发布的全流程
2. **独立性强**：作为独立模块开发，不依赖 AI 模块内部实现
3. **智能性高**：自动生成摘要、更新角色状态、生成下章内容
4. **易用性好**：直观的用户界面，实时的 AI 生成反馈
5. **可靠性高**：充分利用现有框架的成熟功能，确保系统稳定运行

通过实施该集成方案，预计将显著提高用户的创作效率和作品质量，增强系统的竞争力和用户粘性。