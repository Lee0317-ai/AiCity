

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface Project {
  id: string;
  name: string;
  type: string;
  status: '进行中' | '已完成' | '暂停';
  created: string;
  modified: string;
  targetWords: number;
  currentWords: number;
}

interface SortConfig {
  field: keyof Project | null;
  direction: 'asc' | 'desc';
}

const ProjectManagement: React.FC = () => {
  const navigate = useNavigate();
  
  // 模拟项目数据
  const [projectsData, setProjectsData] = useState<Project[]>([
    {
      id: 'proj1',
      name: '星际迷航：新纪元',
      type: '科幻',
      status: '进行中',
      created: '2024-01-15',
      modified: '2024-02-28',
      targetWords: 80000,
      currentWords: 42580
    },
    {
      id: 'proj2',
      name: '魔法学院的秘密',
      type: '奇幻',
      status: '已完成',
      created: '2024-01-10',
      modified: '2024-02-25',
      targetWords: 60000,
      currentWords: 65200
    },
    {
      id: 'proj3',
      name: '都市夜谈',
      type: '都市',
      status: '暂停',
      created: '2024-01-20',
      modified: '2024-02-20',
      targetWords: 100000,
      currentWords: 28450
    },
    {
      id: 'proj4',
      name: '古代王朝的覆灭',
      type: '历史',
      status: '进行中',
      created: '2024-01-05',
      modified: '2024-02-27',
      targetWords: 120000,
      currentWords: 78900
    },
    {
      id: 'proj5',
      name: '雨夜惊魂',
      type: '悬疑',
      status: '进行中',
      created: '2024-01-25',
      modified: '2024-02-26',
      targetWords: 50000,
      currentWords: 15670
    },
    {
      id: 'proj6',
      name: '樱花下的约定',
      type: '言情',
      status: '已完成',
      created: '2024-01-08',
      modified: '2024-02-24',
      targetWords: 70000,
      currentWords: 72340
    },
    {
      id: 'proj7',
      name: '赛博朋克2077：重生',
      type: '科幻',
      status: '暂停',
      created: '2024-01-18',
      modified: '2024-02-19',
      targetWords: 90000,
      currentWords: 35670
    },
    {
      id: 'proj8',
      name: '精灵王国的传说',
      type: '奇幻',
      status: '进行中',
      created: '2024-01-12',
      modified: '2024-02-23',
      targetWords: 85000,
      currentWords: 52340
    }
  ]);

  // 状态管理
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([...projectsData]);
  const [selectedProjects, setSelectedProjects] = useState<Set<string>>(new Set());
  const [projectSearch, setProjectSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: null, direction: 'asc' });

  // 模态框状态
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [showImportExportModal, setShowImportExportModal] = useState(false);

  // 表单数据
  const [newProjectForm, setNewProjectForm] = useState({
    name: '',
    type: '',
    targetWordCount: ''
  });

  const [editProjectForm, setEditProjectForm] = useState({
    id: '',
    name: '',
    type: '',
    targetWordCount: '',
    status: '进行中'
  });

  const [deleteProjectInfo, setDeleteProjectInfo] = useState({
    id: '',
    name: ''
  });

  const [currentImportExportProjectId, setCurrentImportExportProjectId] = useState('');

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 项目管理';
    return () => { document.title = originalTitle; };
  }, []);

  // 应用筛选和排序
  useEffect(() => {
    let filtered = projectsData.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(projectSearch.toLowerCase());
      const matchesStatus = !statusFilter || project.status === statusFilter;
      const matchesType = !typeFilter || project.type === typeFilter;
      
      return matchesSearch && matchesStatus && matchesType;
    });

    // 应用排序
    if (sortConfig.field) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.field!];
        let bValue = b[sortConfig.field!];
        
        if (sortConfig.field === 'created' || sortConfig.field === 'modified') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        } else if (sortConfig.field === 'status') {
          const statusOrder = { '进行中': 3, '已完成': 2, '暂停': 1 };
          aValue = statusOrder[aValue];
          bValue = statusOrder[bValue];
        }

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    setFilteredProjects(filtered);
    setCurrentPage(1); // 重置到第一页
  }, [projectSearch, statusFilter, typeFilter, sortConfig, projectsData]);

  // 工具函数
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN');
  };

  const getStatusClass = (status: string): string => {
    switch (status) {
      case '进行中': return 'active';
      case '已完成': return 'completed';
      case '暂停': return 'paused';
      default: return 'active';
    }
  };

  const showNotification = (message: string): void => {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-6 bg-success text-white px-4 py-2 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  // 事件处理函数
  const handleSort = (field: keyof Project): void => {
    const direction = sortConfig.field === field && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ field, direction });
  };

  const handleSelectAll = (checked: boolean): void => {
    const currentPageProjects = getCurrentPageProjects();
    if (checked) {
      setSelectedProjects(new Set([...selectedProjects, ...currentPageProjects.map(p => p.id)]));
    } else {
      const newSelected = new Set(selectedProjects);
      currentPageProjects.forEach(p => newSelected.delete(p.id));
      setSelectedProjects(newSelected);
    }
  };

  const handleProjectSelect = (projectId: string, checked: boolean): void => {
    const newSelected = new Set(selectedProjects);
    if (checked) {
      newSelected.add(projectId);
    } else {
      newSelected.delete(projectId);
    }
    setSelectedProjects(newSelected);
  };

  const getCurrentPageProjects = (): Project[] => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredProjects.slice(startIndex, endIndex);
  };

  const getTotalPages = (): number => {
    return Math.ceil(filteredProjects.length / pageSize);
  };

  const isAllSelected = (): boolean => {
    const currentPageProjects = getCurrentPageProjects();
    return currentPageProjects.length > 0 && currentPageProjects.every(p => selectedProjects.has(p.id));
  };

  const isIndeterminate = (): boolean => {
    const currentPageProjects = getCurrentPageProjects();
    const selectedCount = currentPageProjects.filter(p => selectedProjects.has(p.id)).length;
    return selectedCount > 0 && selectedCount < currentPageProjects.length;
  };

  const handleNewProjectSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const newProject: Project = {
      id: 'proj' + (projectsData.length + 1),
      name: newProjectForm.name,
      type: newProjectForm.type,
      status: '进行中',
      created: new Date().toISOString().split('T')[0],
      modified: new Date().toISOString().split('T')[0],
      targetWords: parseInt(newProjectForm.targetWordCount || '80000'),
      currentWords: 0
    };
    
    setProjectsData(prev => [newProject, ...prev]);
    setShowNewProjectModal(false);
    setNewProjectForm({ name: '', type: '', targetWordCount: '' });
    showNotification('项目创建成功！');
  };

  const handleEditProjectSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    setProjectsData(prev => prev.map(project => 
      project.id === editProjectForm.id 
        ? { 
            ...project,
            name: editProjectForm.name,
            type: editProjectForm.type,
            targetWords: parseInt(editProjectForm.targetWordCount),
            status: editProjectForm.status as '进行中' | '已完成' | '暂停',
            modified: new Date().toISOString().split('T')[0]
          }
        : project
    ));
    setShowEditProjectModal(false);
    showNotification('项目更新成功！');
  };

  const handleDeleteConfirm = (): void => {
    if (deleteProjectInfo.id) {
      // 单个项目删除
      setProjectsData(prev => prev.filter(project => project.id !== deleteProjectInfo.id));
      setSelectedProjects(prev => {
        const newSet = new Set(prev);
        newSet.delete(deleteProjectInfo.id);
        return newSet;
      });
    } else if (selectedProjects.size > 0) {
      // 批量删除
      setProjectsData(prev => prev.filter(project => !selectedProjects.has(project.id)));
      setSelectedProjects(new Set());
    }
    
    setShowDeleteConfirmModal(false);
    showNotification('项目删除成功！');
  };

  const handleProjectNameClick = (projectId: string): void => {
    navigate(`/idea-generation?projectId=${projectId}`);
  };

  const handleExportAll = (): void => {
    showNotification('正在导出所有项目...');
    console.log('导出所有项目');
  };

  const handleExportFormat = (format: string): void => {
    showNotification(`正在导出 ${format} 文档...`);
    console.log(`导出项目 ${currentImportExportProjectId} 为 ${format} 格式`);
  };

  const handleImportFile = (): void => {
    showNotification('文件选择功能');
    console.log('需要调用文件选择API实现导入功能');
  };

  // 渲染页码
  const renderPageNumbers = (): React.ReactNode[] => {
    const totalPages = getTotalPages();
    const pages: React.ReactNode[] = [];

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pages.push(
          <button
            key={i}
            onClick={() => setCurrentPage(i)}
            className={`px-3 py-1 border border-border-light rounded text-sm transition-colors ${
              i === currentPage ? 'bg-primary text-white border-primary' : 'hover:bg-bg-secondary'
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

  const currentPageProjects = getCurrentPageProjects();
  const totalPages = getTotalPages();
  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, filteredProjects.length);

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
                  src="https://s.coze.cn/image/IBiUaqCKs4w/" 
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
                  <Link to="/project-management" className={`${styles.navItem} ${styles.active} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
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
                  <Link to="/data-analytics" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                    数据分析
                  </Link>
                </li>
                <li>
                  <Link to="/template-management" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                    <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                    模板管理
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">项目管理</h1>
                <nav className="text-sm text-text-secondary">
                  <span>项目管理</span>
                </nav>
              </div>
              <button 
                onClick={() => setShowNewProjectModal(true)}
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-plus"></i>
                <span>新建项目</span>
              </button>
            </div>
          </div>

          {/* 工具栏区域 */}
          <div className="bg-white rounded-xl shadow-card p-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* 搜索和筛选 */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                {/* 搜索框 */}
                <div className="relative">
                  <input 
                    type="text" 
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="搜索项目名称..." 
                    className="w-full sm:w-64 pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"></i>
                </div>
                
                {/* 状态筛选 */}
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">全部状态</option>
                  <option value="进行中">进行中</option>
                  <option value="已完成">已完成</option>
                  <option value="暂停">暂停</option>
                </select>
                
                {/* 类型筛选 */}
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">全部类型</option>
                  <option value="科幻">科幻</option>
                  <option value="奇幻">奇幻</option>
                  <option value="悬疑">悬疑</option>
                  <option value="言情">言情</option>
                  <option value="历史">历史</option>
                  <option value="都市">都市</option>
                </select>
              </div>
              
              {/* 批量操作 */}
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => {
                    setDeleteProjectInfo({ id: '', name: '' });
                    setShowDeleteConfirmModal(true);
                  }}
                  disabled={selectedProjects.size === 0}
                  className="px-4 py-2 border border-danger text-danger rounded-lg hover:bg-danger hover:text-white transition-colors disabled:opacity-50"
                >
                  <i className="fas fa-trash mr-2"></i>
                  批量删除
                </button>
                <button 
                  onClick={handleExportAll}
                  className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
                >
                  <i className="fas fa-download mr-2"></i>
                  导出全部
                </button>
              </div>
            </div>
          </div>

          {/* 项目列表表格 */}
          <div className="bg-white rounded-xl shadow-card overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg-secondary">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <div className="flex items-center space-x-2">
                        <input 
                          type="checkbox" 
                          checked={isAllSelected()}
                          ref={(input) => {
                            if (input) input.indeterminate = isIndeterminate();
                          }}
                          onChange={(e) => handleSelectAll(e.target.checked)}
                          className="rounded border-border-light focus:ring-primary"
                        />
                        <button 
                          onClick={() => handleSort('name')}
                          className={`${styles.sortButton} ${sortConfig.field === 'name' ? styles.active : ''} flex items-center space-x-1 px-2 py-1 rounded text-xs hover:bg-bg-primary transition-colors`}
                        >
                          <span>项目名称</span>
                          <i className="fas fa-sort text-xs"></i>
                        </button>
                      </div>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('created')}
                        className={`${styles.sortButton} ${sortConfig.field === 'created' ? styles.active : ''} flex items-center space-x-1 px-2 py-1 rounded text-xs hover:bg-bg-primary transition-colors`}
                      >
                        <span>创建时间</span>
                        <i className="fas fa-sort text-xs"></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('modified')}
                        className={`${styles.sortButton} ${sortConfig.field === 'modified' ? styles.active : ''} flex items-center space-x-1 px-2 py-1 rounded text-xs hover:bg-bg-primary transition-colors`}
                      >
                        <span>最近修改</span>
                        <i className="fas fa-sort text-xs"></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <button 
                        onClick={() => handleSort('status')}
                        className={`${styles.sortButton} ${sortConfig.field === 'status' ? styles.active : ''} flex items-center space-x-1 px-2 py-1 rounded text-xs hover:bg-bg-primary transition-colors`}
                      >
                        <span>状态</span>
                        <i className="fas fa-sort text-xs"></i>
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <span>操作</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-border-light">
                  {currentPageProjects.map(project => (
                    <tr key={project.id} className={`${styles.tableRow} hover:bg-bg-secondary transition-colors`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <input 
                            type="checkbox" 
                            checked={selectedProjects.has(project.id)}
                            onChange={(e) => handleProjectSelect(project.id, e.target.checked)}
                            className="rounded border-border-light focus:ring-primary"
                          />
                          <div>
                            <div 
                              onClick={() => handleProjectNameClick(project.id)}
                              className="text-sm font-medium text-text-primary cursor-pointer hover:text-primary"
                            >
                              {project.name}
                            </div>
                            <div className="text-sm text-text-secondary">{project.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                        {formatDate(project.created)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                        {formatDate(project.modified)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${styles[`statusBadge${getStatusClass(project.status).charAt(0).toUpperCase() + getStatusClass(project.status).slice(1)}`]}`}>
                          {project.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button 
                          onClick={() => {
                            setEditProjectForm({
                              id: project.id,
                              name: project.name,
                              type: project.type,
                              targetWordCount: project.targetWords.toString(),
                              status: project.status
                            });
                            setShowEditProjectModal(true);
                          }}
                          className="text-primary hover:text-secondary"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          onClick={() => {
                            setDeleteProjectInfo({ id: project.id, name: project.name });
                            setShowDeleteConfirmModal(true);
                          }}
                          className="text-danger hover:text-red-600"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                        <button 
                          onClick={() => {
                            setCurrentImportExportProjectId(project.id);
                            setShowImportExportModal(true);
                          }}
                          className="text-info hover:text-blue-600"
                        >
                          <i className="fas fa-exchange-alt"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 分页区域 */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              显示 <span>{filteredProjects.length > 0 ? startIndex : 0}</span> 到 <span>{endIndex}</span> 条，共 <span>{filteredProjects.length}</span> 条记录
            </div>
            <div className="flex items-center space-x-2">
              <select 
                value={pageSize}
                onChange={(e) => {
                  setPageSize(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3 py-1 border border-border-light rounded text-sm"
              >
                <option value="10">10条/页</option>
                <option value="20">20条/页</option>
                <option value="50">50条/页</option>
              </select>
              <div className="flex items-center space-x-1">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-border-light rounded text-sm hover:bg-bg-secondary transition-colors disabled:opacity-50"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                <div className="flex space-x-1">
                  {renderPageNumbers()}
                </div>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-border-light rounded text-sm hover:bg-bg-secondary transition-colors disabled:opacity-50"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 新建项目模态框 */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card w-full max-w-md">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">新建项目</h3>
                  <button 
                    onClick={() => {
                      setShowNewProjectModal(false);
                      setNewProjectForm({ name: '', type: '', targetWordCount: '' });
                    }}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <form onSubmit={handleNewProjectSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="project-name" className="block text-sm font-medium text-text-primary mb-2">项目名称 *</label>
                    <input 
                      type="text" 
                      id="project-name" 
                      value={newProjectForm.name}
                      onChange={(e) => setNewProjectForm(prev => ({ ...prev, name: e.target.value }))}
                      required 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="project-type" className="block text-sm font-medium text-text-primary mb-2">小说类型 *</label>
                    <select 
                      id="project-type" 
                      value={newProjectForm.type}
                      onChange={(e) => setNewProjectForm(prev => ({ ...prev, type: e.target.value }))}
                      required 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">请选择类型</option>
                      <option value="科幻">科幻</option>
                      <option value="奇幻">奇幻</option>
                      <option value="悬疑">悬疑</option>
                      <option value="言情">言情</option>
                      <option value="历史">历史</option>
                      <option value="都市">都市</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="target-word-count" className="block text-sm font-medium text-text-primary mb-2">目标字数</label>
                    <input 
                      type="number" 
                      id="target-word-count" 
                      value={newProjectForm.targetWordCount}
                      onChange={(e) => setNewProjectForm(prev => ({ ...prev, targetWordCount: e.target.value }))}
                      placeholder="如：80000" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="flex space-x-3 pt-4">
                    <button 
                      type="button" 
                      onClick={() => {
                        setShowNewProjectModal(false);
                        setNewProjectForm({ name: '', type: '', targetWordCount: '' });
                      }}
                      className="flex-1 px-4 py-2 border border-border-light text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                    >
                      创建
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 编辑项目模态框 */}
      {showEditProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card w-full max-w-md">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">编辑项目</h3>
                  <button 
                    onClick={() => setShowEditProjectModal(false)}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <form onSubmit={handleEditProjectSubmit} className="space-y-4">
                  <input type="hidden" value={editProjectForm.id} />
                  <div>
                    <label htmlFor="edit-project-name" className="block text-sm font-medium text-text-primary mb-2">项目名称 *</label>
                    <input 
                      type="text" 
                      id="edit-project-name" 
                      value={editProjectForm.name}
                      onChange={(e) => setEditProjectForm(prev => ({ ...prev, name: e.target.value }))}
                      required 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-project-type" className="block text-sm font-medium text-text-primary mb-2">小说类型 *</label>
                    <select 
                      id="edit-project-type" 
                      value={editProjectForm.type}
                      onChange={(e) => setEditProjectForm(prev => ({ ...prev, type: e.target.value }))}
                      required 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">请选择类型</option>
                      <option value="科幻">科幻</option>
                      <option value="奇幻">奇幻</option>
                      <option value="悬疑">悬疑</option>
                      <option value="言情">言情</option>
                      <option value="历史">历史</option>
                      <option value="都市">都市</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="edit-target-word-count" className="block text-sm font-medium text-text-primary mb-2">目标字数</label>
                    <input 
                      type="number" 
                      id="edit-target-word-count" 
                      value={editProjectForm.targetWordCount}
                      onChange={(e) => setEditProjectForm(prev => ({ ...prev, targetWordCount: e.target.value }))}
                      placeholder="如：80000" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-project-status" className="block text-sm font-medium text-text-primary mb-2">项目状态</label>
                    <select 
                      id="edit-project-status" 
                      value={editProjectForm.status}
                      onChange={(e) => setEditProjectForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="进行中">进行中</option>
                      <option value="已完成">已完成</option>
                      <option value="暂停">暂停</option>
                    </select>
                  </div>
                  <div className="flex space-x-3 pt-4">
                    <button 
                      type="button" 
                      onClick={() => setShowEditProjectModal(false)}
                      className="flex-1 px-4 py-2 border border-border-light text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                    >
                      保存
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 删除确认模态框 */}
      {showDeleteConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card w-full max-w-md">
              <div className="p-6">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-danger bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-exclamation-triangle text-danger text-2xl"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">确认删除</h3>
                  <p className="text-sm text-text-secondary">
                    确定要删除项目 "<span>{deleteProjectInfo.name || Array.from(selectedProjects).map(id => {
                      const project = projectsData.find(p => p.id === id);
                      return project ? project.name : '';
                    }).filter(name => name).join(', ')}</span>" 吗？此操作不可撤销。
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => setShowDeleteConfirmModal(false)}
                    className="flex-1 px-4 py-2 border border-border-light text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    onClick={handleDeleteConfirm}
                    className="flex-1 px-4 py-2 bg-danger text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    删除
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 导入导出模态框 */}
      {showImportExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card w-full max-w-md">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">导入/导出</h3>
                  <button 
                    onClick={() => setShowImportExportModal(false)}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-text-primary mb-2">导出项目</h4>
                    <div className="space-y-2">
                      <button 
                        onClick={() => handleExportFormat('Word')}
                        className="w-full text-left px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors flex items-center space-x-3"
                      >
                        <i className="fas fa-file-word text-blue-600"></i>
                        <span>Word 格式 (.docx)</span>
                      </button>
                      <button 
                        onClick={() => handleExportFormat('Markdown')}
                        className="w-full text-left px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors flex items-center space-x-3"
                      >
                        <i className="fas fa-file-code text-orange-600"></i>
                        <span>Markdown 格式 (.md)</span>
                      </button>
                      <button 
                        onClick={() => handleExportFormat('PDF')}
                        className="w-full text-left px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors flex items-center space-x-3"
                      >
                        <i className="fas fa-file-pdf text-red-600"></i>
                        <span>PDF 格式 (.pdf)</span>
                      </button>
                      <button 
                        onClick={() => handleExportFormat('EPUB')}
                        className="w-full text-left px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors flex items-center space-x-3"
                      >
                        <i className="fas fa-tablet-alt text-green-600"></i>
                        <span>EPUB 格式 (.epub)</span>
                      </button>
                      <button 
                        onClick={() => handleExportFormat('TXT')}
                        className="w-full text-left px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors flex items-center space-x-3"
                      >
                        <i className="fas fa-file-alt text-gray-600"></i>
                        <span>纯文本格式 (.txt)</span>
                      </button>
                    </div>
                  </div>
                  <div className="border-t border-border-light pt-4">
                    <h4 className="font-medium text-text-primary mb-2">导入项目</h4>
                    <div className="border-2 border-dashed border-border-light rounded-lg p-4 text-center">
                      <i className="fas fa-upload text-text-secondary text-2xl mb-2"></i>
                      <p className="text-sm text-text-secondary mb-2">支持导入 Word、Markdown、TXT 格式</p>
                      <button 
                        onClick={handleImportFile}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors text-sm"
                      >
                        选择文件
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;

