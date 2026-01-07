

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './styles.module.css';

interface Template {
  id: string;
  name: string;
  type: 'character' | 'plot' | 'scene' | 'writing';
  isBuiltIn: boolean;
  createdAt: string;
  content: string;
}

interface SortConfig {
  field: keyof Template | '';
  order: 'asc' | 'desc';
}

const TemplateManagement: React.FC = () => {
  // 模拟模板数据
  const mockTemplates: Template[] = [
    {
      id: 'template-001',
      name: '英雄角色模板',
      type: 'character',
      isBuiltIn: true,
      createdAt: '2024-01-15',
      content: '姓名：{{characterName}}\n年龄：{{age}}\n外貌：{{appearance}}\n性格：{{personality}}\n背景故事：{{background}}\n核心动机：{{motivation}}\n特殊技能：{{skills}}'
    },
    {
      id: 'template-002',
      name: '反派角色模板',
      type: 'character',
      isBuiltIn: true,
      createdAt: '2024-01-15',
      content: '姓名：{{characterName}}\n称号：{{title}}\n目标：{{goal}}\n背景：{{background}}\n弱点：{{weakness}}\n与主角关系：{{relationship}}'
    },
    {
      id: 'template-003',
      name: '三幕式情节结构',
      type: 'plot',
      isBuiltIn: true,
      createdAt: '2024-01-15',
      content: '第一幕：铺垫\n- 介绍主角：{{protagonist}}\n- 建立世界观：{{world}}\n- 触发事件：{{incitingIncident}}\n\n第二幕：冲突\n- 主要挑战：{{mainChallenge}}\n- 中点转折：{{midpoint}}\n- 最低谷：{{lowPoint}}\n\n第三幕：解决\n- 最终对决：{{finalShowdown}}\n- 结局：{{resolution}}'
    },
    {
      id: 'template-004',
      name: '场景描写模板',
      type: 'scene',
      isBuiltIn: true,
      createdAt: '2024-01-15',
      content: '场景名称：{{sceneName}}\n时间：{{time}}\n地点：{{location}}\n视角：{{pov}}\n\n环境描写：{{environment}}\n\n角色动作：{{actions}}\n\n对话内容：{{dialogue}}\n\n内心活动：{{innerThoughts}}'
    },
    {
      id: 'template-005',
      name: '悬疑写作模板',
      type: 'writing',
      isBuiltIn: true,
      createdAt: '2024-01-15',
      content: '引子：{{hook}}\n\n线索铺设：{{clues}}\n\n红鲱鱼：{{redHerring}}\n\n高潮反转：{{twist}}\n\n结局：{{resolution}}'
    },
    {
      id: 'template-006',
      name: '我的科幻角色模板',
      type: 'character',
      isBuiltIn: false,
      createdAt: '2024-02-10',
      content: '角色名称：{{name}}\n种族：{{race}}\n科技能力：{{techSkills}}\n宇宙观：{{cosmology}}\n飞船：{{spaceship}}\n特殊装备：{{equipment}}'
    },
    {
      id: 'template-007',
      name: '情感冲突场景',
      type: 'scene',
      isBuiltIn: false,
      createdAt: '2024-02-12',
      content: '冲突双方：{{characters}}\n情感核心：{{emotion}}\n触发事件：{{trigger}}\n对话升级：{{dialogueEscalation}}\n情感爆发：{{emotionalClimax}}\n结果：{{outcome}}'
    },
    {
      id: 'template-008',
      name: '奇幻世界构建',
      type: 'writing',
      isBuiltIn: false,
      createdAt: '2024-02-15',
      content: '世界名称：{{worldName}}\n魔法体系：{{magicSystem}}\n种族分布：{{races}}\n历史背景：{{history}}\n地理特征：{{geography}}\n政治格局：{{politics}}'
    }
  ];

  // 状态管理
  const [allTemplates, setAllTemplates] = useState<Template[]>(mockTemplates);
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>(mockTemplates);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: '', order: 'asc' });
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [builtInFilter, setBuiltInFilter] = useState('');

  // 模态框状态
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showTemplateDrawer, setShowTemplateDrawer] = useState(false);
  const [currentEditingTemplate, setCurrentEditingTemplate] = useState<Template | null>(null);
  const [deleteTargetTemplate, setDeleteTargetTemplate] = useState<Template | null>(null);

  // 表单状态
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    content: ''
  });

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 模板管理';
    return () => { document.title = originalTitle; };
  }, []);

  // 筛选和排序逻辑
  useEffect(() => {
    let filtered = allTemplates.filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !typeFilter || template.type === typeFilter;
      const matchesBuiltIn = !builtInFilter || 
        (builtInFilter === 'built-in' && template.isBuiltIn) || 
        (builtInFilter === 'custom' && !template.isBuiltIn);

      return matchesSearch && matchesType && matchesBuiltIn;
    });

    // 排序
    if (sortConfig.field) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.field];
        let bValue = b[sortConfig.field];

        if (sortConfig.field === 'isBuiltIn') {
          aValue = aValue ? 1 : 0;
          bValue = bValue ? 1 : 0;
        }

        if (sortConfig.order === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

    setFilteredTemplates(filtered);
    setCurrentPage(1); // 重置到第一页
  }, [searchTerm, typeFilter, builtInFilter, sortConfig, allTemplates]);

  // 分页逻辑
  const totalPages = Math.ceil(filteredTemplates.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentPageTemplates = filteredTemplates.slice(startIndex, endIndex);

  // 事件处理函数
  const handleSort = (field: keyof Template) => {
    const newOrder = sortConfig.field === field && sortConfig.order === 'asc' ? 'desc' : 'asc';
    setSortConfig({ field, order: newOrder });
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const handleOpenTemplateModal = (template: Template | null = null) => {
    setCurrentEditingTemplate(template);
    if (template) {
      setFormData({
        name: template.name,
        type: template.type,
        content: template.content
      });
    } else {
      setFormData({ name: '', type: '', content: '' });
    }
    setShowTemplateModal(true);
  };

  const handleCloseTemplateModal = () => {
    setShowTemplateModal(false);
    setCurrentEditingTemplate(null);
    setFormData({ name: '', type: '', content: '' });
  };

  const handleSaveTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.type || !formData.content) {
      showNotification('请填写完整的模板信息', 'error');
      return;
    }

    if (currentEditingTemplate) {
      // 编辑现有模板
      setAllTemplates(prev => prev.map(t => 
        t.id === currentEditingTemplate.id 
          ? { ...t, ...formData }
          : t
      ));
      showNotification('模板已更新');
    } else {
      // 新建模板
      const newTemplate: Template = {
        id: `template-${Date.now()}`,
        name: formData.name,
        type: formData.type as 'character' | 'plot' | 'scene' | 'writing',
        isBuiltIn: false,
        createdAt: new Date().toISOString().split('T')[0],
        content: formData.content
      };
      setAllTemplates(prev => [newTemplate, ...prev]);
      showNotification('模板已创建');
    }

    handleCloseTemplateModal();
  };

  const handleShowTemplateDetail = (templateId: string) => {
    const template = allTemplates.find(t => t.id === templateId);
    if (template) {
      setCurrentEditingTemplate(template);
      setShowTemplateDrawer(true);
    }
  };

  const handleCloseTemplateDrawer = () => {
    setShowTemplateDrawer(false);
    setCurrentEditingTemplate(null);
  };

  const handleOpenDeleteModal = (template: Template) => {
    setDeleteTargetTemplate(template);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setDeleteTargetTemplate(null);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetTemplate) {
      setAllTemplates(prev => prev.filter(t => t.id !== deleteTargetTemplate.id));
      showNotification('模板已删除');
    }
    handleCloseDeleteModal();
  };

  const handleUseTemplate = () => {
    showNotification('模板已应用到当前项目');
    handleCloseTemplateDrawer();
  };

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    // 简单的通知实现，可以后续优化为更复杂的组件
    console.log(`${type}: ${message}`);
  };

  const getTypeName = (type: string) => {
    const typeMap: Record<string, string> = {
      'character': '角色模板',
      'plot': '情节模板',
      'scene': '场景模板',
      'writing': '写作模板'
    };
    return typeMap[type] || type;
  };

  const getSortIcon = (field: keyof Template) => {
    if (sortConfig.field !== field) {
      return 'fas fa-sort text-xs';
    }
    return `fas fa-sort-${sortConfig.order === 'asc' ? 'up' : 'down'} text-xs`;
  };

  // 生成页码按钮
  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pages.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={`px-3 py-1 border rounded text-sm transition-colors ${
              i === currentPage 
                ? 'bg-primary text-white border-primary' 
                : 'border-border-light hover:bg-bg-secondary'
            }`}
          >
            {i}
          </button>
        );
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        pages.push(
          <span key={`ellipsis-${i}`} className="px-2 text-text-secondary">
            ...
          </span>
        );
      }
    }
    return pages;
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 顶部导航栏 */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-border-light h-16 z-50">
        <div className="flex items-center justify-between h-full px-6">
          {/* Logo和品牌 */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <i className="fas fa-feather-alt text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold text-text-primary">墨境</span>
            </div>
          </div>
          
          {/* 中央搜索框 */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input 
                type="text" 
                placeholder="搜索项目、角色、情节..." 
                className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"></i>
            </div>
          </div>
          
          {/* 右侧操作区 */}
          <div className="flex items-center space-x-4">
            {/* 消息通知 */}
            <button className="relative p-2 text-text-secondary hover:text-primary transition-colors">
              <i className="fas fa-bell text-lg"></i>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-danger rounded-full"></span>
            </button>
            
            {/* 用户头像和下拉菜单 */}
            <div className="relative">
              <button className="flex items-center space-x-2 p-1 rounded-lg hover:bg-bg-secondary transition-colors">
                <img 
                  src="https://s.coze.cn/image/VXBuacKGk5s/" 
                  alt="用户头像" 
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm text-text-primary">张小明</span>
                <i className="fas fa-chevron-down text-xs text-text-secondary"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主布局容器 */}
      <div className="flex pt-16">
        {/* 左侧菜单 */}
        <aside className={`fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-border-light z-40 ${styles.sidebarTransition}`}>
          <div className="p-4">
            {/* 全局功能导航 */}
            <nav>
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">全局功能</h3>
              <ul className="space-y-1">
                <li>
                  <Link to="/dashboard" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-home w-5 text-center mr-3"></i>
                    工作台
                  </Link>
                </li>
                <li>
                  <Link to="/project-management" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-folder w-5 text-center mr-3"></i>
                    项目管理
                  </Link>
                </li>
                <li>
                  <Link to="/inspiration-collection" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-star w-5 text-center mr-3"></i>
                    灵感收集
                  </Link>
                </li>
                <li>
                  <Link to="/template-management" className={`${styles.navItem} ${styles.active} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                    模板管理
                  </Link>
                </li>
                <li>
                  <Link to="/data-analytics" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                    数据分析
                  </Link>
                </li>
                <li>
                  <Link to="/user-settings" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-cog w-5 text-center mr-3"></i>
                    用户设置
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </aside>

        {/* 主内容区 */}
        <main className="flex-1 ml-64 p-6">
          {/* 页面头部 */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-text-primary mb-2">模板管理</h1>
                <nav className="text-sm text-text-secondary">
                  <span>全局功能</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>模板管理</span>
                </nav>
              </div>
              <button 
                onClick={() => handleOpenTemplateModal()}
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-plus"></i>
                <span>新建模板</span>
              </button>
            </div>
          </div>

          {/* 工具栏区域 */}
          <div className="bg-white rounded-xl shadow-card p-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* 搜索框 */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="搜索模板名称..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"></i>
                </div>
              </div>
              
              {/* 筛选条件 */}
              <div className="flex items-center space-x-4">
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">全部类型</option>
                  <option value="character">角色模板</option>
                  <option value="plot">情节模板</option>
                  <option value="scene">场景模板</option>
                  <option value="writing">写作模板</option>
                </select>
                
                <select 
                  value={builtInFilter}
                  onChange={(e) => setBuiltInFilter(e.target.value)}
                  className="border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">全部来源</option>
                  <option value="built-in">内置模板</option>
                  <option value="custom">自定义模板</option>
                </select>
              </div>
            </div>
          </div>

          {/* 模板列表 */}
          <div className="bg-white rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg-secondary">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('name')}
                        className="flex items-center space-x-1 hover:text-primary transition-colors"
                      >
                        <span>模板名称</span>
                        <i className={getSortIcon('name')}></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('type')}
                        className="flex items-center space-x-1 hover:text-primary transition-colors"
                      >
                        <span>类型</span>
                        <i className={getSortIcon('type')}></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('isBuiltIn')}
                        className="flex items-center space-x-1 hover:text-primary transition-colors"
                      >
                        <span>来源</span>
                        <i className={getSortIcon('isBuiltIn')}></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('createdAt')}
                        className="flex items-center space-x-1 hover:text-primary transition-colors"
                      >
                        <span>创建时间</span>
                        <i className={getSortIcon('createdAt')}></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">操作</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-border-light">
                  {currentPageTemplates.map(template => (
                    <tr key={template.id} className={styles.tableRow}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => handleShowTemplateDetail(template.id)}
                          className="text-primary hover:text-secondary font-medium"
                        >
                          {template.name}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`${styles.templateTypeBadge} ${styles[`type${template.type.charAt(0).toUpperCase() + template.type.slice(1)}`]}`}>
                          {getTypeName(template.type)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${template.isBuiltIn ? 'bg-success bg-opacity-10 text-success' : 'bg-info bg-opacity-10 text-info'}`}>
                          <i className={`fas fa-${template.isBuiltIn ? 'check-circle' : 'user'} mr-1`}></i>
                          {template.isBuiltIn ? '内置模板' : '自定义'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                        {template.createdAt}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button 
                          onClick={() => handleOpenTemplateModal(template)}
                          className="text-primary hover:text-secondary" 
                          title="编辑"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        {!template.isBuiltIn && (
                          <button 
                            onClick={() => handleOpenDeleteModal(template)}
                            className="text-danger hover:text-red-600" 
                            title="删除"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* 分页区域 */}
            <div className="px-6 py-4 border-t border-border-light">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <span>共 <span>{filteredTemplates.length}</span> 个模板</span>
                  <span>每页显示</span>
                  <select 
                    value={pageSize}
                    onChange={(e) => handlePageSizeChange(parseInt(e.target.value))}
                    className="border border-border-light rounded px-2 py-1 text-sm"
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                  </select>
                  <span>个</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-border-light rounded text-sm hover:bg-bg-secondary transition-colors disabled:opacity-50"
                  >
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <div className="flex space-x-1">
                    {renderPageNumbers()}
                  </div>
                  <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="px-3 py-1 border border-border-light rounded text-sm hover:bg-bg-secondary transition-colors disabled:opacity-50"
                  >
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 新建/编辑模板模态框 */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {currentEditingTemplate ? '编辑模板' : '新建模板'}
                  </h3>
                  <button 
                    onClick={handleCloseTemplateModal}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times text-xl"></i>
                  </button>
                </div>
              </div>
              
              <form onSubmit={handleSaveTemplate} className="p-6 space-y-4">
                <div>
                  <label htmlFor="template-name" className="block text-sm font-medium text-text-primary mb-2">
                    模板名称 *
                  </label>
                  <input 
                    type="text" 
                    id="template-name" 
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    required 
                  />
                </div>
                
                <div>
                  <label htmlFor="template-type" className="block text-sm font-medium text-text-primary mb-2">
                    模板类型 *
                  </label>
                  <select 
                    id="template-type" 
                    value={formData.type}
                    onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    required
                  >
                    <option value="">请选择模板类型</option>
                    <option value="character">角色模板</option>
                    <option value="plot">情节模板</option>
                    <option value="scene">场景模板</option>
                    <option value="writing">写作模板</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="template-content" className="block text-sm font-medium text-text-primary mb-2">
                    模板内容 *
                  </label>
                  <textarea 
                    id="template-content" 
                    rows={10}
                    value={formData.content}
                    onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none" 
                    placeholder="请输入模板内容，支持使用{{变量名}}作为占位符..." 
                    required
                  />
                </div>
                
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border-light">
                  <button 
                    type="button" 
                    onClick={handleCloseTemplateModal}
                    className="px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-primary hover:bg-secondary text-white rounded-lg transition-colors"
                  >
                    保存
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 模板详情抽屉 */}
      {showTemplateDrawer && currentEditingTemplate && (
        <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-xl z-50 transform transition-transform duration-300">
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-border-light">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">{currentEditingTemplate.name}</h3>
                <button 
                  onClick={handleCloseTemplateDrawer}
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-text-secondary mb-2">模板名称</h4>
                  <p className="text-text-primary">{currentEditingTemplate.name}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-text-secondary mb-2">模板类型</h4>
                  <span className={`${styles.templateTypeBadge} ${styles[`type${currentEditingTemplate.type.charAt(0).toUpperCase() + currentEditingTemplate.type.slice(1)}`]}`}>
                    {getTypeName(currentEditingTemplate.type)}
                  </span>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-text-secondary mb-2">来源</h4>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${currentEditingTemplate.isBuiltIn ? 'bg-success bg-opacity-10 text-success' : 'bg-info bg-opacity-10 text-info'}`}>
                    <i className={`fas fa-${currentEditingTemplate.isBuiltIn ? 'check-circle' : 'user'} mr-1`}></i>
                    {currentEditingTemplate.isBuiltIn ? '内置模板' : '自定义'}
                  </span>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-text-secondary mb-2">创建时间</h4>
                  <p className="text-text-primary">{currentEditingTemplate.createdAt}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-text-secondary mb-2">模板内容</h4>
                  <div className="bg-bg-secondary rounded-lg p-4 text-text-primary whitespace-pre-wrap">
                    {currentEditingTemplate.content}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-border-light">
              <div className="flex space-x-3">
                <button 
                  onClick={handleUseTemplate}
                  className="flex-1 px-4 py-2 bg-primary hover:bg-secondary text-white rounded-lg transition-colors"
                >
                  <i className="fas fa-download mr-2"></i>
                  应用模板
                </button>
                <button 
                  onClick={() => {
                    handleCloseTemplateDrawer();
                    handleOpenTemplateModal(currentEditingTemplate);
                  }}
                  className="px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                >
                  <i className="fas fa-edit mr-2"></i>
                  编辑
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 删除确认对话框 */}
      {showDeleteModal && deleteTargetTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card w-full max-w-md">
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-danger bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-trash text-danger text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">确认删除</h3>
                <p className="text-text-secondary mb-6">
                  {'确定要删除模板" '}<span className="font-medium">{deleteTargetTemplate.name}</span>{'"吗？此操作不可撤销。'}
                </p>
                
                <div className="flex space-x-3">
                  <button 
                    onClick={handleCloseDeleteModal}
                    className="flex-1 px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    onClick={handleConfirmDelete}
                    className="flex-1 px-4 py-2 bg-danger hover:bg-red-600 text-white rounded-lg transition-colors"
                  >
                    删除
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateManagement;

