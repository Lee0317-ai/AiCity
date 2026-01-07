

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './styles.module.css';

interface Scene {
  id: number;
  name: string;
  pov: string;
  time: string;
  location: string;
  conflict: string;
  plotPoint: string;
  status: string;
  goal: string;
}

const ScenePlanningPage: React.FC = () => {
  // 模拟场景数据
  const [scenes, setScenes] = useState<Scene[]>([
    {
      id: 1,
      name: "星际舰队出发",
      pov: "亚历克斯·陈",
      time: "星际历3047年",
      location: "地球星际舰队总部",
      conflict: "亚历克斯接到紧急任务，需要带领舰队前往未知星域调查异常信号",
      plotPoint: "开端",
      status: "已完成",
      goal: "展示主角的责任感和领导力，建立故事背景"
    },
    {
      id: 2,
      name: "遭遇外星文明",
      pov: "莉娜·沃克",
      time: "星际历3047年",
      location: "α星系边缘",
      conflict: "舰队遭遇神秘外星文明，双方产生误解和紧张对峙",
      plotPoint: "发展",
      status: "进行中",
      goal: "引入主要冲突，展示角色的外交能力"
    },
    {
      id: 3,
      name: "内部叛变阴谋",
      pov: "马库斯·约翰逊",
      time: "星际历3047年",
      location: "企业号星舰",
      conflict: "马库斯发现舰桥上有船员密谋叛变，面临是否揭发的道德困境",
      plotPoint: "发展",
      status: "草稿",
      goal: "增加故事复杂度，展示角色的忠诚和勇气"
    },
    {
      id: 4,
      name: "时空扭曲危机",
      pov: "伊芙·罗斯托娃",
      time: "星际历3047年",
      location: "未知星云",
      conflict: "舰队进入时空扭曲区域，面临现实和幻觉的界限模糊",
      plotPoint: "高潮",
      status: "未开始",
      goal: "创造紧张氛围，展示角色的智慧和冷静"
    },
    {
      id: 5,
      name: "真相揭露",
      pov: "亚历克斯·陈",
      time: "星际历3047年",
      location: "外星母舰",
      conflict: "亚历克斯发现异常信号的真正来源，揭示整个事件的真相",
      plotPoint: "高潮",
      status: "未开始",
      goal: "解开谜团，推动故事向结局发展"
    },
    {
      id: 6,
      name: "最终决战",
      pov: "莉娜·沃克",
      time: "星际历3047年",
      location: "超新星附近",
      conflict: "舰队与敌对势力展开最终决战，决定银河系的命运",
      plotPoint: "结局",
      status: "未开始",
      goal: "提供史诗般的高潮场面，展示角色的成长"
    }
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [filteredScenes, setFilteredScenes] = useState<Scene[]>([...scenes]);
  const [selectedScenes, setSelectedScenes] = useState<Set<number>>(new Set());
  const [editingSceneId, setEditingSceneId] = useState<number | null>(null);
  const [isSceneModalOpen, setIsSceneModalOpen] = useState(false);
  const [isSceneDrawerOpen, setIsSceneDrawerOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentSceneId, setCurrentSceneId] = useState<number | null>(null);
  const [sceneSearchTerm, setSceneSearchTerm] = useState('');
  const [povFilter, setPovFilter] = useState('');
  const [plotFilter, setPlotFilter] = useState('');
  const [sortField, setSortField] = useState('');

  // 表单状态
  const [sceneFormData, setSceneFormData] = useState({
    name: '',
    pov: '',
    time: '',
    location: '',
    plotPoint: '',
    conflict: '',
    goal: ''
  });

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 场景规划';
    return () => { document.title = originalTitle; };
  }, []);

  // 应用筛选器
  useEffect(() => {
    applyFilters();
  }, [scenes, sceneSearchTerm, povFilter, plotFilter, sortField]);

  const applyFilters = () => {
    let filtered = scenes.filter(scene => {
      const matchesSearch = !sceneSearchTerm || 
        scene.name.toLowerCase().includes(sceneSearchTerm.toLowerCase()) || 
        scene.conflict.toLowerCase().includes(sceneSearchTerm.toLowerCase());
      const matchesPov = !povFilter || scene.pov === povFilter;
      const matchesPlot = !plotFilter || scene.plotPoint === plotFilter;
      
      return matchesSearch && matchesPov && matchesPlot;
    });

    // 排序
    if (sortField) {
      filtered.sort((a, b) => {
        if (a[sortField as keyof Scene] < b[sortField as keyof Scene]) return -1;
        if (a[sortField as keyof Scene] > b[sortField as keyof Scene]) return 1;
        return 0;
      });
    }

    setFilteredScenes(filtered);
    setCurrentPage(1);
  };

  const getPovColor = (pov: string) => {
    const colors: { [key: string]: string } = {
      '亚历克斯·陈': 'bg-primary bg-opacity-10 text-primary',
      '莉娜·沃克': 'bg-secondary bg-opacity-10 text-secondary',
      '马库斯·约翰逊': 'bg-tertiary bg-opacity-10 text-tertiary',
      '伊芙·罗斯托娃': 'bg-warning bg-opacity-10 text-warning'
    };
    return colors[pov] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      '已完成': 'bg-success bg-opacity-10 text-success',
      '进行中': 'bg-info bg-opacity-10 text-info',
      '草稿': 'bg-warning bg-opacity-10 text-warning',
      '未开始': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const handleSelectAll = (checked: boolean) => {
    const currentPageSceneIds = getCurrentPageScenes().map(scene => scene.id);
    if (checked) {
      setSelectedScenes(new Set([...selectedScenes, ...currentPageSceneIds]));
    } else {
      const newSelected = new Set(selectedScenes);
      currentPageSceneIds.forEach(id => newSelected.delete(id));
      setSelectedScenes(newSelected);
    }
  };

  const handleSceneCheckboxChange = (sceneId: number, checked: boolean) => {
    const newSelected = new Set(selectedScenes);
    if (checked) {
      newSelected.add(sceneId);
    } else {
      newSelected.delete(sceneId);
    }
    setSelectedScenes(newSelected);
  };

  const isAllSelected = () => {
    const currentPageScenes = getCurrentPageScenes();
    return currentPageScenes.length > 0 && 
           currentPageScenes.every(scene => selectedScenes.has(scene.id));
  };

  const isIndeterminate = () => {
    const currentPageScenes = getCurrentPageScenes();
    const selectedCount = currentPageScenes.filter(scene => selectedScenes.has(scene.id)).length;
    return selectedCount > 0 && selectedCount < currentPageScenes.length;
  };

  const getCurrentPageScenes = () => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredScenes.slice(startIndex, endIndex);
  };

  const getTotalPages = () => {
    return Math.ceil(filteredScenes.length / pageSize);
  };

  const changePage = (page: number) => {
    const totalPages = getTotalPages();
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const generatePageNumbers = () => {
    const totalPages = getTotalPages();
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const openSceneModal = (sceneId: number | null = null) => {
    setEditingSceneId(sceneId);
    setSceneFormData({
      name: '',
      pov: '',
      time: '',
      location: '',
      plotPoint: '',
      conflict: '',
      goal: ''
    });

    if (sceneId) {
      const scene = scenes.find(s => s.id === sceneId);
      if (scene) {
        setSceneFormData({
          name: scene.name,
          pov: scene.pov,
          time: scene.time,
          location: scene.location,
          plotPoint: scene.plotPoint,
          conflict: scene.conflict,
          goal: scene.goal
        });
      }
    }

    setIsSceneModalOpen(true);
  };

  const closeSceneModal = () => {
    setIsSceneModalOpen(false);
    setEditingSceneId(null);
    setSceneFormData({
      name: '',
      pov: '',
      time: '',
      location: '',
      plotPoint: '',
      conflict: '',
      goal: ''
    });
  };

  const handleSceneSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingSceneId) {
      // 编辑现有场景
      setScenes(prevScenes => prevScenes.map(scene => 
        scene.id === editingSceneId 
          ? { ...scene, ...sceneFormData, status: scene.status }
          : scene
      ));
    } else {
      // 新建场景
      const newScene: Scene = {
        ...sceneFormData,
        id: Math.max(...scenes.map(s => s.id)) + 1,
        status: '草稿'
      };
      setScenes(prevScenes => [...prevScenes, newScene]);
    }

    closeSceneModal();
    showNotification(editingSceneId ? '场景已更新' : '场景已创建');
  };

  const openSceneDrawer = (sceneId: number) => {
    setCurrentSceneId(sceneId);
    setIsSceneDrawerOpen(true);
  };

  const closeSceneDrawer = () => {
    setIsSceneDrawerOpen(false);
    setCurrentSceneId(null);
  };

  const openDeleteModal = (sceneId: number | null = null) => {
    setEditingSceneId(sceneId);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setEditingSceneId(null);
  };

  const handleConfirmDelete = () => {
    if (editingSceneId === null && selectedScenes.size > 0) {
      // 批量删除
      setScenes(prevScenes => prevScenes.filter(scene => !selectedScenes.has(scene.id)));
      setSelectedScenes(new Set());
    } else if (editingSceneId !== null) {
      // 单个删除
      setScenes(prevScenes => prevScenes.filter(scene => scene.id !== editingSceneId));
    }

    closeDeleteModal();
    showNotification('场景已删除');
  };

  const handleBatchDelete = () => {
    if (selectedScenes.size === 0) return;
    
    const sceneNames = Array.from(selectedScenes).map(id => {
      const scene = scenes.find(s => s.id === id);
      return scene ? scene.name : '';
    }).filter(name => name).join(', ');
    
    console.log(`确定要删除选中的 ${selectedScenes.size} 个场景吗？\n(${sceneNames})\n此操作无法撤销。`);
    openDeleteModal(null);
  };

  const handleExport = () => {
    console.log('导出场景功能');
    showNotification('场景导出功能');
  };

  const showNotification = (message: string) => {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-6 bg-success text-white px-4 py-2 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const currentScene = currentSceneId ? scenes.find(s => s.id === currentSceneId) : null;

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
                  src="https://s.coze.cn/image/DJsB3VRyh_o/" 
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
            {/* 项目切换区域 */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide">当前项目</h3>
                <button className="text-primary hover:text-secondary transition-colors">
                  <i className="fas fa-exchange-alt text-sm"></i>
                </button>
              </div>
              <div className="bg-gradient-to-r from-primary to-secondary text-white p-3 rounded-lg">
                <h4 className="font-medium">《星际迷航：新纪元》</h4>
                <p className="text-xs opacity-90 mt-1">科幻小说</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs">进度: 65%</span>
                  <i className="fas fa-chevron-right text-xs"></i>
                </div>
              </div>
            </div>
            
            {/* 项目内导航 */}
            <nav className="mb-6">
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">创作流程</h3>
              <ul className="space-y-1">
                <li><Link to="/idea-generation" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-lightbulb w-5 text-center mr-3"></i>
                  创意生成
                </Link></li>
                <li><Link to="/character-management" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-users w-5 text-center mr-3"></i>
                  角色管理
                </Link></li>
                <li><Link to="/plot-design" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-sitemap w-5 text-center mr-3"></i>
                  故事线设计
                </Link></li>
                <li><Link to="/scene-planning" className={`${styles.navItem} ${styles.active} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-map-marked-alt w-5 text-center mr-3"></i>
                  场景规划
                </Link></li>
                <li><Link to="/writing-editor" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-edit w-5 text-center mr-3"></i>
                  写作编辑器
                </Link></li>
                <li><Link to="/review-optimization" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-spell-check w-5 text-center mr-3"></i>
                  审核优化
                </Link></li>
              </ul>
            </nav>
            
            {/* 全局功能 */}
            <nav>
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">全局功能</h3>
              <ul className="space-y-1">
                <li><Link to="/inspiration-collection" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-star w-5 text-center mr-3"></i>
                  灵感收集
                </Link></li>
                <li><Link to="/data-analytics" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                  数据分析
                </Link></li>
                <li><Link to="/template-management" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                  模板管理
                </Link></li>
                <li><Link to="/user-settings" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-cog w-5 text-center mr-3"></i>
                  用户设置
                </Link></li>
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">场景规划</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>场景规划</span>
                </nav>
              </div>
              <button 
                onClick={() => openSceneModal()}
                className={`${styles.btnPrimary} px-4 py-2 rounded-lg flex items-center space-x-2`}
              >
                <i className="fas fa-plus"></i>
                <span>新建场景</span>
              </button>
            </div>
          </div>

          {/* 工具栏区域 */}
          <div className="bg-white rounded-xl shadow-card p-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* 搜索和筛选 */}
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 flex-1">
                {/* 搜索框 */}
                <div className="relative flex-1 max-w-md">
                  <input 
                    type="text" 
                    placeholder="搜索场景名称..." 
                    value={sceneSearchTerm}
                    onChange={(e) => setSceneSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"></i>
                </div>
                
                {/* POV筛选 */}
                <select 
                  value={povFilter}
                  onChange={(e) => setPovFilter(e.target.value)}
                  className="px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">所有视角</option>
                  <option value="亚历克斯·陈">亚历克斯·陈</option>
                  <option value="莉娜·沃克">莉娜·沃克</option>
                  <option value="马库斯·约翰逊">马库斯·约翰逊</option>
                  <option value="伊芙·罗斯托娃">伊芙·罗斯托娃</option>
                </select>
                
                {/* 情节点筛选 */}
                <select 
                  value={plotFilter}
                  onChange={(e) => setPlotFilter(e.target.value)}
                  className="px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">所有情节点</option>
                  <option value="开端">开端</option>
                  <option value="发展">发展</option>
                  <option value="高潮">高潮</option>
                  <option value="结局">结局</option>
                </select>
              </div>
              
              {/* 批量操作 */}
              <div className="flex items-center space-x-3">
                <button 
                  onClick={handleBatchDelete}
                  disabled={selectedScenes.size === 0}
                  className={`${styles.btnDanger} px-4 py-2 rounded-lg flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <i className="fas fa-trash"></i>
                  <span>批量删除</span>
                </button>
                <button 
                  onClick={handleExport}
                  className={`${styles.btnSecondary} px-4 py-2 rounded-lg flex items-center space-x-2`}
                >
                  <i className="fas fa-download"></i>
                  <span>导出场景</span>
                </button>
              </div>
            </div>
          </div>

          {/* 场景清单表格 */}
          <div className="bg-white rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg-secondary">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      <input 
                        type="checkbox" 
                        checked={isAllSelected()}
                        ref={(input) => {
                          if (input) input.indeterminate = isIndeterminate();
                        }}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="rounded border-border-light"
                      />
                    </th>
                    <th 
                      className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                      onClick={() => setSortField(sortField === 'name' ? '' : 'name')}
                    >
                      场景名称
                      <i className="fas fa-sort ml-1"></i>
                    </th>
                    <th 
                      className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                      onClick={() => setSortField(sortField === 'pov' ? '' : 'pov')}
                    >
                      POV
                      <i className="fas fa-sort ml-1"></i>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      时间/地点
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      核心冲突
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      状态
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-border-light">
                  {getCurrentPageScenes().map(scene => (
                    <tr key={scene.id} className={`${styles.tableRow} transition-colors`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input 
                          type="checkbox" 
                          checked={selectedScenes.has(scene.id)}
                          onChange={(e) => handleSceneCheckboxChange(scene.id, e.target.checked)}
                          className="rounded border-border-light"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => openSceneDrawer(scene.id)}
                          className="text-primary hover:text-secondary font-medium"
                        >
                          {scene.name}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPovColor(scene.pov)}`}>
                          {scene.pov}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                        {scene.time || '未知'}<br />{scene.location || '未知'}
                      </td>
                      <td className="px-6 py-4 text-sm text-text-secondary max-w-xs truncate" title={scene.conflict}>
                        {scene.conflict}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(scene.status)}`}>
                          {scene.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button 
                          onClick={() => openSceneModal(scene.id)}
                          className="text-primary hover:text-secondary" 
                          title="编辑"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          onClick={() => openDeleteModal(scene.id)}
                          className="text-danger hover:text-red-700" 
                          title="删除"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* 分页区域 */}
            <div className="px-6 py-4 bg-bg-secondary border-t border-border-light">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <span>共 <span>{filteredScenes.length}</span> 个场景</span>
                  <span>每页显示</span>
                  <select 
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(parseInt(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="border border-border-light rounded px-2 py-1"
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => changePage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-border-light rounded hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <div className="flex space-x-1">
                    {generatePageNumbers().map(page => (
                      <button 
                        key={page}
                        onClick={() => changePage(page)}
                        className={`px-3 py-1 border border-border-light rounded ${
                          page === currentPage ? 'bg-primary text-white border-primary' : 'hover:bg-white'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <button 
                    onClick={() => changePage(currentPage + 1)}
                    disabled={currentPage === getTotalPages()}
                    className="px-3 py-1 border border-border-light rounded hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 新建/编辑场景模态框 */}
      {isSceneModalOpen && (
        <div className="fixed inset-0 z-50">
          <div 
            className={styles.modalOverlay}
            onClick={closeSceneModal}
          ></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {editingSceneId ? '编辑场景' : '新建场景'}
                  </h3>
                  <button 
                    onClick={closeSceneModal}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              <form onSubmit={handleSceneSubmit} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="scene-name" className="block text-sm font-medium text-text-primary">
                      场景名称 *
                    </label>
                    <input 
                      type="text" 
                      id="scene-name" 
                      value={sceneFormData.name}
                      onChange={(e) => setSceneFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="scene-pov" className="block text-sm font-medium text-text-primary">
                      POV视角 *
                    </label>
                    <select 
                      id="scene-pov" 
                      value={sceneFormData.pov}
                      onChange={(e) => setSceneFormData(prev => ({ ...prev, pov: e.target.value }))}
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      required
                    >
                      <option value="">选择视角角色</option>
                      <option value="亚历克斯·陈">亚历克斯·陈</option>
                      <option value="莉娜·沃克">莉娜·沃克</option>
                      <option value="马库斯·约翰逊">马库斯·约翰逊</option>
                      <option value="伊芙·罗斯托娃">伊芙·罗斯托娃</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="scene-time" className="block text-sm font-medium text-text-primary">
                      时间设定
                    </label>
                    <input 
                      type="text" 
                      id="scene-time" 
                      value={sceneFormData.time}
                      onChange={(e) => setSceneFormData(prev => ({ ...prev, time: e.target.value }))}
                      placeholder="如：23世纪、星际历3047年" 
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="scene-location" className="block text-sm font-medium text-text-primary">
                      地点设定
                    </label>
                    <input 
                      type="text" 
                      id="scene-location" 
                      value={sceneFormData.location}
                      onChange={(e) => setSceneFormData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="如：企业号星舰、瓦肯星" 
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="scene-plot-point" className="block text-sm font-medium text-text-primary">
                    关联情节点
                  </label>
                  <select 
                    id="scene-plot-point" 
                    value={sceneFormData.plotPoint}
                    onChange={(e) => setSceneFormData(prev => ({ ...prev, plotPoint: e.target.value }))}
                    className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">选择情节点</option>
                    <option value="开端">开端</option>
                    <option value="发展">发展</option>
                    <option value="高潮">高潮</option>
                    <option value="结局">结局</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="scene-conflict" className="block text-sm font-medium text-text-primary">
                    核心冲突 *
                  </label>
                  <textarea 
                    id="scene-conflict" 
                    rows={3} 
                    value={sceneFormData.conflict}
                    onChange={(e) => setSceneFormData(prev => ({ ...prev, conflict: e.target.value }))}
                    placeholder="描述本场景的核心冲突和主要事件" 
                    className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    required
                  ></textarea>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="scene-goal" className="block text-sm font-medium text-text-primary">
                    预期目标
                  </label>
                  <textarea 
                    id="scene-goal" 
                    rows={2} 
                    value={sceneFormData.goal}
                    onChange={(e) => setSceneFormData(prev => ({ ...prev, goal: e.target.value }))}
                    placeholder="本场景希望达成的叙事目标" 
                    className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                
                <div className="flex items-center justify-end space-x-3 pt-4">
                  <button 
                    type="button" 
                    onClick={closeSceneModal}
                    className={`${styles.btnSecondary} px-6 py-2 rounded-lg`}
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    className={`${styles.btnPrimary} px-6 py-2 rounded-lg`}
                  >
                    保存
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 场景详情抽屉 */}
      {isSceneDrawerOpen && currentScene && (
        <div className="fixed inset-y-0 right-0 z-50">
          <div 
            className={styles.drawerOverlay}
            onClick={closeSceneDrawer}
          ></div>
          <div className="relative flex h-full max-w-md w-full">
            <div className="bg-white shadow-xl flex flex-col w-full">
              <div className="px-6 py-4 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">{currentScene.name}</h3>
                  <button 
                    onClick={closeSceneDrawer}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">POV视角</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPovColor(currentScene.pov)}`}>
                      {currentScene.pov}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">时间设定</h4>
                    <p className="text-sm text-text-secondary">{currentScene.time || '未设定'}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">地点设定</h4>
                    <p className="text-sm text-text-secondary">{currentScene.location || '未设定'}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">关联情节点</h4>
                    <p className="text-sm text-text-secondary">{currentScene.plotPoint || '未设定'}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">核心冲突</h4>
                    <p className="text-sm text-text-secondary">{currentScene.conflict}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">预期目标</h4>
                    <p className="text-sm text-text-secondary">{currentScene.goal || '未设定'}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">状态</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(currentScene.status)}`}>
                      {currentScene.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-border-light">
                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      closeSceneDrawer();
                      openSceneModal(currentScene.id);
                    }}
                    className={`flex-1 ${styles.btnPrimary} py-2 rounded-lg`}
                  >
                    编辑场景
                  </button>
                  <button 
                    onClick={closeSceneDrawer}
                    className={`flex-1 ${styles.btnSecondary} py-2 rounded-lg`}
                  >
                    关闭
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 删除确认对话框 */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50">
          <div 
            className={styles.modalOverlay}
            onClick={closeDeleteModal}
          ></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card max-w-md w-full">
              <div className="px-6 py-6 text-center">
                <div className="w-16 h-16 bg-danger bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-exclamation-triangle text-danger text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">确认删除</h3>
                <p className="text-text-secondary mb-6">
                  {editingSceneId !== null 
                    ? '确定要删除这个场景吗？此操作无法撤销。'
                    : `确定要删除选中的 ${selectedScenes.size} 个场景吗？此操作无法撤销。`
                  }
                </p>
                <div className="flex space-x-3">
                  <button 
                    onClick={closeDeleteModal}
                    className={`flex-1 ${styles.btnSecondary} py-2 rounded-lg`}
                  >
                    取消
                  </button>
                  <button 
                    onClick={handleConfirmDelete}
                    className={`flex-1 ${styles.btnDanger} py-2 rounded-lg`}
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

export default ScenePlanningPage;

