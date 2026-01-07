# AI 交流小说生成系统 - 独立模块集成规划

## 1. 现有系统分析

### 1.1 Yudao 框架概述

Yudao 是一个基于 Java Spring Boot + Vue3 的现代化开发框架，具备以下特点：

- **后端**：Java Spring Boot，采用分层架构，包含 controller、service、model 等标准结构
- **前端**：Vue3 + TypeScript + Vite，使用 Element Plus 组件库
- **数据库**：MySQL，已设计完善的数据模型
- **AI 模块**：独立的 AI 模块，提供 AI 图像生成、AI 写作等 API

### 1.2 设计原则

- **独立性**：小说生成系统作为独立模块开发，不依赖 AI 模块内部实现
- **松耦合**：通过 API 调用 AI 模块，而非直接依赖
- **可扩展性**：采用模块化设计，便于后续功能扩展
- **一致性**：保持与 Yudao 框架一致的技术栈和代码风格

## 2. 集成架构设计

### 2.1 整体架构

```
┌───────────────────────────────────────────────────────────────────────┐
│                              前端应用层                                │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │
│  │  小说首页  │  │  创意构思  │  │  章节创作  │  │  修改润色与审阅  │   │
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

### 2.2 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 前端 | Vue3, TypeScript, Vite, Element Plus | 基于现有 Yudao 前端技术栈 |
| 后端 | Java Spring Boot, MyBatis-Plus | 基于现有 Yudao 后端技术栈 |
| 数据库 | MySQL | 基于现有 Yudao 数据库 |
| AI 服务 | 通过 API 调用现有 AI 模块 | 松耦合调用，不直接依赖 |
| 中间件 | Redis | 用于缓存小说数据和 AI 生成结果 |

## 3. 后端集成方案

### 3.1 目录结构设计

```
└── yudao-server/src/main/java/cn/iocoder/yudao/server/
    ├── controller/               # 控制器层
    │   └── novel/                # 小说生成控制器（独立模块）
    │       ├── NovelController.java       # 小说项目控制器
    │       ├── IdeaController.java        # 创意构思控制器
    │       ├── ChapterController.java     # 章节创作控制器
    │       └── ReviewController.java      # 审阅修改控制器
    ├── service/                  # 服务层
    │   └── novel/                # 小说生成服务（独立模块）
    │       ├── NovelService.java          # 小说项目服务
    │       ├── IdeaService.java           # 创意构思服务
    │       ├── ChapterService.java        # 章节创作服务
    │       ├── ReviewService.java         # 审阅修改服务
    │       └── ai/                       # AI 模块调用服务
    │           └── AINovelService.java    # 调用 AI 模块的服务
    ├── model/entity/             # 实体层
    │   └── novel/                # 小说生成实体（独立模块）
    │       ├── NovelProject.java          # 小说项目实体
    │       ├── NovelIdea.java             # 创意构思实体
    │       ├── NovelChapter.java          # 章节实体
    │       └── NovelReview.java           # 审阅修改实体
    ├── model/vo/                 # VO 层
    │   └── novel/                # 小说生成 VO（独立模块）
    │       ├── NovelProjectVO.java        # 小说项目 VO
    │       ├── NovelIdeaVO.java           # 创意构思 VO
    │       ├── NovelChapterVO.java        # 章节 VO
    │       └── NovelReviewVO.java         # 审阅修改 VO
    └── config/                   # 配置类
        └── novel/                # 小说生成配置（独立模块）
            └── NovelConfig.java           # 小说生成配置
```

### 3.2 API 路径设计

| 功能模块 | API 路径 | 说明 |
|----------|----------|------|
| 小说项目 | `/api/novel/project/` | 小说项目管理 API |
| 创意构思 | `/api/novel/idea/` | 创意构思 API |
| 章节创作 | `/api/novel/chapter/` | 章节创作 API |
| 审阅修改 | `/api/novel/review/` | 审阅修改 API |

### 3.3 AI 模块调用设计

创建独立的 AI 调用服务，通过 HTTP 请求调用现有 AI 模块的 API：

```java
@Component
public class AINovelService {

    @Autowired
    private RestTemplate restTemplate;

    @Value("${yudao.ai.base-url}")
    private String aiBaseUrl;

    @Value("${yudao.ai.api-key}")
    private String aiApiKey;

    /**
     * 调用 AI 模块生成小说标题
     */
    public String generateTitle(String keywords, String genre) {
        // 构建请求参数
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("keywords", keywords);
        requestBody.put("genre", genre);
        requestBody.put("type", "novel_title");

        // 发送请求到 AI 模块
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("X-API-KEY", aiApiKey);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
        ResponseEntity<Map> response = restTemplate.exchange(
                aiBaseUrl + "/api/ai/write/generate",
                HttpMethod.POST,
                entity,
                Map.class
        );

        // 处理响应
        Map<String, Object> result = response.getBody();
        return (String) result.get("content");
    }

    /**
     * 调用 AI 模块生成章节内容
     */
    public String generateChapterContent(String projectId, String chapterTitle, String context) {
        // 类似实现...
    }

    // 其他 AI 调用方法...
}
```

## 4. 前端集成方案

### 4.1 目录结构设计

```
└── yudao-ui/src/
    ├── api/                      # API 层
    │   └── novel/                # 小说生成 API（独立模块）
    │       ├── index.ts           # API 入口
    │       ├── novel.ts           # 小说项目 API
    │       ├── idea.ts            # 创意构思 API
    │       ├── chapter.ts         # 章节创作 API
    │       └── review.ts          # 审阅修改 API
    ├── components/                # 组件层
    │   └── novel/                # 小说生成组件（独立模块）
    │       ├── TitleGenerator.vue     # 书名生成组件
    │       ├── DNAGenerator.vue       # 核心DNA生成组件
    │       ├── ChapterGenerator.vue   # 章节生成组件
    │       └── ReviewPanel.vue        # 审阅修改面板
    ├── views/                     # 视图层
    │   └── novel/                # 小说生成页面（独立模块）
    │       ├── index.vue              # 小说生成首页
    │       ├── project/               # 小说项目管理
    │       │   ├── index.vue          # 项目列表
    │       │   └── edit.vue           # 项目编辑
    │       ├── idea/                  # 创意构思
    │       │   ├── index.vue          # 创意列表
    │       │   └── generate.vue       # 创意生成
    │       ├── chapter/               # 章节创作
    │       │   ├── index.vue          # 章节列表
    │       │   └── edit.vue           # 章节编辑
    │       └── review/                # 审阅修改
    │           ├── index.vue          # 审阅列表
    │           └── edit.vue           # 审阅编辑
    └── utils/                     # 工具层
        └── novel/                # 小说生成工具（独立模块）
            ├── constants.ts           # 常量定义
            └── utils.ts               # 工具函数
```

### 4.2 路由设计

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
        path: 'chapter',
        name: 'NovelChapter',
        component: () => import('@/views/novel/chapter/index.vue'),
        meta: {
          title: '章节创作',
          permissions: ['novel:chapter:view']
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

### 4.3 API 调用设计

```typescript
// src/api/novel/idea.ts
import request from '@/config/axios'

/**
 * 生成小说创意
 */
export const generateIdea = (data: any) => {
  return request.post<{
    title: string;
    logline: string;
    dna: string;
  }>({
    url: '/api/novel/idea/generate',
    data
  })
}

/**
 * 获取创意列表
 */
export const getIdeaList = (params?: any) => {
  return request.get<Array<any>>({
    url: '/api/novel/idea/list',
    params
  })
}

// 其他 API 方法...
```

## 5. 数据库设计

### 5.1 小说项目表（novel_project）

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
  `story_dna` text DEFAULT NULL COMMENT '故事核心DNA',
  `user_id` bigint(20) NOT NULL COMMENT '创建用户ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`),
  CONSTRAINT `fk_novel_project_user` FOREIGN KEY (`user_id`) REFERENCES `system_user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='小说项目表';
```

### 5.2 创意构思表（novel_idea）

```sql
CREATE TABLE `novel_idea` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '创意ID',
  `project_id` bigint(20) DEFAULT NULL COMMENT '关联项目ID',
  `keywords` varchar(255) NOT NULL COMMENT '关键词',
  `genre` varchar(50) NOT NULL COMMENT '小说类型',
  `title` varchar(100) DEFAULT NULL COMMENT '生成的书名',
  `logline` varchar(255) DEFAULT NULL COMMENT '生成的爆梗',
  `story_dna` text DEFAULT NULL COMMENT '生成的核心DNA',
  `user_id` bigint(20) NOT NULL COMMENT '创建用户ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_novel_idea_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_idea_user` FOREIGN KEY (`user_id`) REFERENCES `system_user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='创意构思表';
```

### 5.3 章节表（novel_chapter）

```sql
CREATE TABLE `novel_chapter` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '章节ID',
  `project_id` bigint(20) NOT NULL COMMENT '项目ID',
  `title` varchar(100) NOT NULL COMMENT '章节标题',
  `content` longtext DEFAULT NULL COMMENT '章节内容',
  `word_count` int(11) NOT NULL DEFAULT '0' COMMENT '章节字数',
  `order_num` int(11) NOT NULL DEFAULT '0' COMMENT '排序号',
  `ai_generated` tinyint(4) NOT NULL DEFAULT '0' COMMENT '是否AI生成：1-是，0-否',
  `status` tinyint(4) NOT NULL DEFAULT '1' COMMENT '状态：1-草稿，2-已发布',
  `user_id` bigint(20) NOT NULL COMMENT '创建用户ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_order_num` (`order_num`),
  KEY `idx_status` (`status`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_novel_chapter_project` FOREIGN KEY (`project_id`) REFERENCES `novel_project` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_chapter_user` FOREIGN KEY (`user_id`) REFERENCES `system_user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='章节表';
```

### 5.4 审阅修改表（novel_review）

```sql
CREATE TABLE `novel_review` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '审阅ID',
  `chapter_id` bigint(20) NOT NULL COMMENT '章节ID',
  `type` varchar(50) NOT NULL COMMENT '审阅类型：devil-魔鬼编辑，humanize-文风拟合',
  `original_content` text DEFAULT NULL COMMENT '原始内容',
  `optimized_content` text DEFAULT NULL COMMENT '优化后内容',
  `suggestions` json DEFAULT NULL COMMENT '审阅建议，JSON格式',
  `user_id` bigint(20) NOT NULL COMMENT '创建用户ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_chapter_id` (`chapter_id`),
  KEY `idx_type` (`type`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_novel_review_chapter` FOREIGN KEY (`chapter_id`) REFERENCES `novel_chapter` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_novel_review_user` FOREIGN KEY (`user_id`) REFERENCES `system_user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='审阅修改表';
```

## 6. 配置管理

### 6.1 后端配置

在 `application.yaml` 中添加小说生成相关配置：

```yaml
# 小说生成配置
yudao:
  novel:
    # AI 模块配置
    ai:
      base-url: http://localhost:8080  # AI 模块基础URL
      api-key: your-ai-api-key        # AI 模块API密钥
      timeout: 30000                   # AI 调用超时时间（毫秒）
    # 小说生成配置
    generate:
      title-max-length: 20            # 书名最大长度
      logline-max-length: 100         # 爆梗最大长度
      chapter-max-words: 5000         # 章节最大字数
      auto-save-interval: 300         # 自动保存间隔（秒）
    # Redis 缓存配置
    redis:
      key-prefix: novel:              # Redis 键前缀
      expire-time: 3600               # 缓存过期时间（秒）
```

### 6.2 前端配置

在 `.env` 文件中添加小说生成相关配置：

```
# 小说生成配置
VITE_NOVEL_API_BASE_URL = '/api/novel'
VITE_NOVEL_AUTO_SAVE_INTERVAL = 300000  # 自动保存间隔（毫秒）
VITE_NOVEL_EDITOR_HEIGHT = 600          # 编辑器高度
```

## 7. 开发计划

### 7.1 第一阶段：核心功能开发（2-3周）

| 任务 | 负责人 | 时间 | 描述 |
|------|--------|------|------|
| 数据库设计 | 后端开发 | 1周 | 设计并创建小说生成相关数据库表 |
| 后端 API 开发 | 后端开发 | 2周 | 开发小说生成、创意构思、章节创作、审阅修改等 API |
| AI 模块调用集成 | 后端开发 | 1周 | 实现通过 API 调用现有 AI 模块 |
| 前端页面开发 | 前端开发 | 2周 | 开发小说生成首页、创意生成、章节创作、审阅修改等页面 |

### 7.2 第二阶段：功能完善与测试（2周）

| 任务 | 负责人 | 时间 | 描述 |
|------|--------|------|------|
| 功能优化 | 前后端开发 | 1周 | 优化现有功能，提升用户体验 |
| 系统测试 | 测试人员 | 1周 | 进行功能测试、性能测试、安全测试 |
| Bug 修复 | 前后端开发 | 1周 | 修复测试中发现的 Bug |

### 7.3 第三阶段：上线与运营（1周）

| 任务 | 负责人 | 时间 | 描述 |
|------|--------|------|------|
| 部署上线 | 运维人员 | 1天 | 部署系统到生产环境 |
| 文档编写 | 技术文档 | 2天 | 编写用户手册和技术文档 |
| 运营推广 | 运营人员 | 1周 | 进行系统推广和用户培训 |

## 8. 系统特点

### 8.1 独立性

- 作为独立模块开发，不依赖 AI 模块内部实现
- 通过 API 调用 AI 模块，保持松耦合关系
- 可以独立部署和维护

### 8.2 完整性

- 覆盖小说创作全流程：从创意构思到章节发布
- 提供丰富的 AI 辅助功能
- 支持小说项目的完整生命周期管理

### 8.3 可扩展性

- 模块化设计，便于后续功能扩展
- 支持添加新的小说类型和创作模板
- 支持集成更多 AI 模型和服务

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

通过将 AI 交流小说生成系统设计为独立模块，我们可以充分利用现有 Yudao 框架的优势，同时保持系统的独立性和可扩展性。该集成方案采用了松耦合的设计原则，通过 API 调用现有 AI 模块，避免了直接依赖，便于后续维护和扩展。

该集成方案具有以下优势：
1. **独立性强**：作为独立模块开发，不依赖 AI 模块内部实现
2. **松耦合设计**：通过 API 调用 AI 模块，保持良好的扩展性
3. **完整的功能覆盖**：覆盖小说创作全流程，提供丰富的 AI 辅助功能
4. **良好的用户体验**：直观的界面设计，实时的 AI 生成反馈
5. **高可靠性**：充分利用现有框架的成熟功能，确保系统稳定运行

通过实施该集成方案，预计将显著提高用户的创作效率和作品质量，增强系统的竞争力和用户粘性。