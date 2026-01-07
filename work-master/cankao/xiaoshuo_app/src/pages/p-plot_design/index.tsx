

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './styles.module.css';

interface PlotPoint {
  id: string;
  name: string;
  description: string;
  characters: string[];
  type: 'normal' | 'choice' | 'turning';
  isChoice: boolean;
  options?: string[];
  branch?: string;
}

const PlotDesignPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStructure, setCurrentStructure] = useState('three-act');
  const [editingPlotPoint, setEditingPlotPoint] = useState<PlotPoint | null>(null);
  const [plotPoints, setPlotPoints] = useState<PlotPoint[]>([
    {
      id: 'plot-1',
      name: '主角登场',
      description: '亚历克斯·陈在星际学院的最后一天，接到了一项危险的任务。',
      characters: ['亚历克斯·陈'],
      type: 'normal',
      isChoice: false
    },
    {
      id: 'plot-2',
      name: '任务分配',
      description: '亚历克斯被分配到"远航者号"飞船，结识了莉娜·沃克。',
      characters: ['亚历克斯·陈', '莉娜·沃克'],
      type: 'normal',
      isChoice: false
    },
    {
      id: 'choice-1',
      name: '第一次选择',
      description: '飞船遭遇异常信号，亚历克斯需要决定是否偏离航线进行调查。',
      characters: ['亚历克斯·陈', '莉娜·沃克'],
      type: 'choice',
      isChoice: true,
      options: ['选项A: 偏离航线调查 → 发现外星文明', '选项B: 按原计划航行 → 避开危险但错过机会']
    },
    {
      id: 'plot-3',
      name: '发现外星文明',
      description: '亚历克斯决定调查信号，发现了一个古老的外星文明遗迹。',
      characters: ['亚历克斯·陈', '莉娜·沃克'],
      type: 'normal',
      isChoice: false,
      branch: 'A'
    },
    {
      id: 'plot-4',
      name: '遭遇海盗',
      description: '按原计划航行时遭遇太空海盗袭击，飞船受损严重。',
      characters: ['亚历克斯·陈', '莉娜·沃克'],
      type: 'normal',
      isChoice: false,
      branch: 'B'
    },
    {
      id: 'plot-5',
      name: '团队危机',
      description: '飞船引擎出现故障，团队内部出现分歧。',
      characters: ['亚历克斯·陈', '莉娜·沃克', '马库斯·约翰逊'],
      type: 'normal',
      isChoice: false
    },
    {
      id: 'choice-2',
      name: '最终抉择',
      description: '面对帝国舰队的围攻，亚历克斯必须做出最后的决定。',
      characters: ['亚历克斯·陈', '莉娜·沃克', '伊芙·罗斯托娃'],
      type: 'choice',
      isChoice: true,
      options: ['选项A: 牺牲自己拯救团队', '选项B: 与敌人谈判寻求和平', '选项C: 启动秘密武器同归于尽']
    },
    {
      id: 'plot-6',
      name: '高潮对决',
      description: '最终决战爆发，所有角色的命运在此交汇。',
      characters: ['所有主要角色'],
      type: 'normal',
      isChoice: false
    },
    {
      id: 'plot-7',
      name: '结局',
      description: '战争结束，新的星际秩序建立，角色们迎来新的开始。',
      characters: ['所有主要角色'],
      type: 'normal',
      isChoice: false
    }
  ]);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 故事线设计';
    return () => { document.title = originalTitle; };
  }, []);

  const handleAddPlotPoint = () => {
    setEditingPlotPoint(null);
    setIsModalOpen(true);
  };

  const handleEditPlotPoint = (plotId: string) => {
    const plotPoint = plotPoints.find(p => p.id === plotId);
    setEditingPlotPoint(plotPoint || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPlotPoint(null);
  };

  const handleStructureChange = (value: string) => {
    setCurrentStructure(value);
  };

  const handleConflictDesign = () => {
    console.log('打开冲突设计工具');
  };

  const handleTurningPoint = () => {
    console.log('打开转折点安排工具');
  };

  const handleChoicePoint = () => {
    console.log('打开选择点设置工具');
  };

  const handleConflictNodeClick = (point: string) => {
    console.log('点击冲突路径节点:', point);
  };

  const choicePointCount = plotPoints.filter(p => p.isChoice).length;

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
                  src="https://s.coze.cn/image/crhtNIBaKNA/" 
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
                <li><Link to="/plot-design" className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-sitemap w-5 text-center mr-3"></i>
                  故事线设计
                </Link></li>
                <li><Link to="/scene-planning" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">故事线设计</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>故事线设计</span>
                </nav>
              </div>
              <div className="flex items-center space-x-4">
                {/* 叙事结构选择器 */}
                <select 
                  value={currentStructure}
                  onChange={(e) => handleStructureChange(e.target.value)}
                  className="border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="three-act">三幕式结构</option>
                  <option value="hero-journey">英雄之旅</option>
                  <option value="non-linear">非线性叙事</option>
                  <option value="multi-perspective">多视角叙事</option>
                  <option value="chapter-based">章节式结构</option>
                </select>
                <button 
                  onClick={handleAddPlotPoint}
                  className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-plus"></i>
                  <span>添加情节点</span>
                </button>
              </div>
            </div>
          </div>

          {/* 工具栏区域 */}
          <div className="bg-white rounded-xl shadow-card p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={handleConflictDesign}
                  className="flex items-center space-x-2 px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                >
                  <i className="fas fa-exclamation-triangle text-warning"></i>
                  <span className="text-sm">冲突设计</span>
                </button>
                <button 
                  onClick={handleTurningPoint}
                  className="flex items-center space-x-2 px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                >
                  <i className="fas fa-magic text-tertiary"></i>
                  <span className="text-sm">转折点安排</span>
                </button>
                <button 
                  onClick={handleChoicePoint}
                  className="flex items-center space-x-2 px-3 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                >
                  <i className="fas fa-random text-secondary"></i>
                  <span className="text-sm">选择点设置</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">情节点总数: </span>
                <span className="text-sm font-medium text-text-primary">{plotPoints.length}</span>
                <span className="text-sm text-text-secondary">|</span>
                <span className="text-sm text-text-secondary">选择点: </span>
                <span className="text-sm font-medium text-warning">{choicePointCount}</span>
              </div>
            </div>
          </div>

          {/* 时间线情节编辑器 */}
          <section className="bg-white rounded-xl shadow-card p-6 mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-6">故事时间线</h2>
            
            {/* 主要时间线 */}
            <div className="relative">
              {/* 第一幕 */}
              <div className="mb-8">
                <h3 className="text-md font-medium text-text-primary mb-4 flex items-center">
                  <i className="fas fa-circle text-primary mr-2"></i>
                  第一幕：启程
                </h3>
                <div className="relative ml-6">
                  {/* 时间线连接线 */}
                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 ${styles.timelineLine}`}></div>
                  
                  {/* 情节点1 */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-1')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-primary rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-border-light rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">主角登场</h4>
                        <span className="text-xs bg-primary bg-opacity-10 text-primary px-2 py-1 rounded-full">开端</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">亚历克斯·陈在星际学院的最后一天，接到了一项危险的任务。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 亚历克斯·陈</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>

                  {/* 情节点2 */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-2')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-primary rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-border-light rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">任务分配</h4>
                        <span className="text-xs bg-secondary bg-opacity-10 text-secondary px-2 py-1 rounded-full">发展</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">亚历克斯被分配到"远航者号"飞船，结识了莉娜·沃克。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 亚历克斯·陈, 莉娜·沃克</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>

                  {/* 选择点1 */}
                  <div 
                    className={`${styles.plotPoint} ${styles.plotPointChoice} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('choice-1')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-warning rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border-2 border-warning rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">第一次选择</h4>
                        <span className="text-xs bg-warning bg-opacity-10 text-warning px-2 py-1 rounded-full">选择点</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">飞船遭遇异常信号，亚历克斯需要决定是否偏离航线进行调查。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
                        <span>涉及角色: 亚历克斯·陈, 莉娜·沃克</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                      {/* 选择选项 */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <span className="text-xs">选项A: 偏离航线调查 → 发现外星文明</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-danger rounded-full"></div>
                          <span className="text-xs">选项B: 按原计划航行 → 避开危险但错过机会</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 第二幕 */}
              <div className="mb-8">
                <h3 className="text-md font-medium text-text-primary mb-4 flex items-center">
                  <i className="fas fa-circle text-secondary mr-2"></i>
                  第二幕：挑战
                </h3>
                <div className="relative ml-6">
                  {/* 时间线连接线 */}
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-secondary"></div>
                  
                  {/* 情节点3 (选项A分支) */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-3')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-success rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-success rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">发现外星文明</h4>
                        <span className="text-xs bg-success bg-opacity-10 text-success px-2 py-1 rounded-full">分支A</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">亚历克斯决定调查信号，发现了一个古老的外星文明遗迹。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 亚历克斯·陈, 莉娜·沃克</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>

                  {/* 情节点4 (选项B分支) */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-4')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-danger rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-danger rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">遭遇海盗</h4>
                        <span className="text-xs bg-danger bg-opacity-10 text-danger px-2 py-1 rounded-full">分支B</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">按原计划航行时遭遇太空海盗袭击，飞船受损严重。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 亚历克斯·陈, 莉娜·沃克</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>

                  {/* 情节点5 */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-5')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-border-light rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">团队危机</h4>
                        <span className="text-xs bg-secondary bg-opacity-10 text-secondary px-2 py-1 rounded-full">发展</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">飞船引擎出现故障，团队内部出现分歧。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 亚历克斯·陈, 莉娜·沃克, 马库斯·约翰逊</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 第三幕 */}
              <div className="mb-8">
                <h3 className="text-md font-medium text-text-primary mb-4 flex items-center">
                  <i className="fas fa-circle text-tertiary mr-2"></i>
                  第三幕：解决
                </h3>
                <div className="relative ml-6">
                  {/* 时间线连接线 */}
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-tertiary"></div>
                  
                  {/* 选择点2 */}
                  <div 
                    className={`${styles.plotPoint} ${styles.plotPointChoice} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('choice-2')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-warning rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border-2 border-warning rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">最终抉择</h4>
                        <span className="text-xs bg-warning bg-opacity-10 text-warning px-2 py-1 rounded-full">选择点</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">面对帝国舰队的围攻，亚历克斯必须做出最后的决定。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
                        <span>涉及角色: 亚历克斯·陈, 莉娜·沃克, 伊芙·罗斯托娃</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                      {/* 选择选项 */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <span className="text-xs">选项A: 牺牲自己拯救团队</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-info rounded-full"></div>
                          <span className="text-xs">选项B: 与敌人谈判寻求和平</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          <span className="text-xs">选项C: 启动秘密武器同归于尽</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 情节点6 */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-6')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-tertiary rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-border-light rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">高潮对决</h4>
                        <span className="text-xs bg-tertiary bg-opacity-10 text-tertiary px-2 py-1 rounded-full">高潮</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">最终决战爆发，所有角色的命运在此交汇。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 所有主要角色</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>

                  {/* 情节点7 */}
                  <div 
                    className={`${styles.plotPoint} relative flex items-center mb-8 ml-4`}
                    onClick={() => handleEditPlotPoint('plot-7')}
                  >
                    <div className="absolute -left-6 w-4 h-4 bg-success rounded-full border-2 border-white shadow-md"></div>
                    <div className="bg-white border border-border-light rounded-lg p-4 min-w-80 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary">结局</h4>
                        <span className="text-xs bg-success bg-opacity-10 text-success px-2 py-1 rounded-full">结局</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">战争结束，新的星际秩序建立，角色们迎来新的开始。</p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>涉及角色: 所有主要角色</span>
                        <button className="text-primary hover:text-secondary">编辑</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 冲突升级路径设计区 */}
          <section className="bg-white rounded-xl shadow-card p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-6">冲突升级路径</h2>
            
            {/* 冲突路径可视化 */}
            <div className="relative h-64 bg-bg-secondary rounded-lg p-4 mb-6">
              <svg className="w-full h-full" viewBox="0 0 800 200">
                {/* 主要冲突路径 */}
                <g>
                  <path d="M50 100 Q200 50 350 100 T650 100" stroke="#6366f1" strokeWidth="3" fill="none" className={styles.conflictPath}/>
                  <circle cx="50" cy="100" r="8" fill="#6366f1" onClick={() => handleConflictNodeClick('initial')}/>
                  <circle cx="350" cy="100" r="8" fill="#6366f1" onClick={() => handleConflictNodeClick('escalation')}/>
                  <circle cx="650" cy="100" r="8" fill="#6366f1" onClick={() => handleConflictNodeClick('resolution')}/>
                  <text x="50" y="80" textAnchor="middle" className="text-sm fill-text-secondary">初始冲突</text>
                  <text x="350" y="80" textAnchor="middle" className="text-sm fill-text-secondary">冲突升级</text>
                  <text x="650" y="80" textAnchor="middle" className="text-sm fill-text-secondary">最终解决</text>
                </g>
                
                {/* 分支A冲突路径 */}
                <g>
                  <path d="M350 100 Q450 30 550 80" stroke="#10b981" strokeWidth="2" fill="none" strokeDasharray="3,3"/>
                  <circle cx="550" cy="80" r="6" fill="#10b981" onClick={() => handleConflictNodeClick('branch-a')}/>
                  <text x="550" y="60" textAnchor="middle" className="text-xs fill-text-secondary">分支A解决</text>
                </g>
                
                {/* 分支B冲突路径 */}
                <g>
                  <path d="M350 100 Q450 170 550 120" stroke="#ef4444" strokeWidth="2" fill="none" strokeDasharray="3,3"/>
                  <circle cx="550" cy="120" r="6" fill="#ef4444" onClick={() => handleConflictNodeClick('branch-b')}/>
                  <text x="550" y="140" textAnchor="middle" className="text-xs fill-text-secondary">分支B解决</text>
                </g>
              </svg>
            </div>
            
            {/* 冲突路径详情 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-bg-secondary rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3 flex items-center">
                  <i className="fas fa-fire text-primary mr-2"></i>
                  主要冲突
                </h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• 人类与帝国的星际战争</li>
                  <li>• 亚历克斯的身份认同危机</li>
                  <li>• 团队内部的信任问题</li>
                </ul>
              </div>
              
              <div className="bg-bg-secondary rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3 flex items-center">
                  <i className="fas fa-code-branch text-success mr-2"></i>
                  分支A发展
                </h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• 发现外星科技对抗帝国</li>
                  <li>• 建立新的星际联盟</li>
                  <li>• 和平解决冲突</li>
                </ul>
              </div>
              
              <div className="bg-bg-secondary rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3 flex items-center">
                  <i className="fas fa-exclamation-triangle text-danger mr-2"></i>
                  分支B发展
                </h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• 被迫使用禁术武器</li>
                  <li>• 付出巨大代价获胜</li>
                  <li>• 悲剧性结局</li>
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 添加/编辑情节点模态框 */}
      {isModalOpen && (
        <div 
          className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center ${styles.modalBackdrop}`}
          onClick={handleCloseModal}
        >
          <div 
            className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">
                  {editingPlotPoint ? '编辑情节点' : '添加情节点'}
                </h3>
                <button onClick={handleCloseModal} className="text-text-secondary hover:text-text-primary">
                  <i className="fas fa-times"></i>
                </button>
              </div>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">情节点名称</label>
                  <input 
                    type="text" 
                    defaultValue={editingPlotPoint?.name || ''}
                    className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    required 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">情节点描述</label>
                  <textarea 
                    rows={3}
                    defaultValue={editingPlotPoint?.description || ''}
                    className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    required
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">涉及角色</label>
                  <select 
                    multiple 
                    className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="alex">亚历克斯·陈</option>
                    <option value="lena">莉娜·沃克</option>
                    <option value="marcus">马库斯·约翰逊</option>
                    <option value="eve">伊芙·罗斯托娃</option>
                  </select>
                  <p className="text-xs text-text-secondary mt-1">按住Ctrl键可多选</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">情节点类型</label>
                  <select className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="normal">普通情节点</option>
                    <option value="choice">选择点</option>
                    <option value="turning">转折点</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">选择选项</label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input 
                        type="text" 
                        placeholder="选项A"
                        className="flex-1 px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      />
                      <button type="button" className="text-danger hover:text-red-700">
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                  <button type="button" className="mt-2 text-primary hover:text-secondary text-sm">
                    <i className="fas fa-plus mr-1"></i>添加选项
                  </button>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button 
                    type="button" 
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 px-4 py-2 bg-primary hover:bg-secondary text-white rounded-lg transition-colors"
                  >
                    保存
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlotDesignPage;

