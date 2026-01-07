

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';
import { ReviewIssue, ReviewStats, ReviewProgress } from './types';

const ReviewOptimizationPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 状态管理
  const [activeNavItem, setActiveNavItem] = useState<string>('nav-review');
  const [issueFilter, setIssueFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [reviewProgress, setReviewProgress] = useState<ReviewProgress>({
    percentage: 0,
    isRunning: false
  });
  const [showNotification, setShowNotification] = useState<boolean>(false);
  const [notificationMessage, setNotificationMessage] = useState<string>('');

  // 审核问题数据
  const [reviewIssues, setReviewIssues] = useState<ReviewIssue[]>([
    {
      id: '1',
      type: 'logic',
      status: 'pending',
      chapter: '第12章',
      title: '飞船技术设定矛盾',
      description: '在第12章中，亚历克斯的飞船被描述为拥有超光速引擎，但在之前的章节中提到该型号飞船不具备此功能。这种设定矛盾可能会让读者感到困惑。',
      quote: '"引擎的轰鸣声在船舱内回荡，超光速引擎的蓝色光芒照亮了控制台..."',
      suggestion: '1. 统一飞船技术设定，删除超光速引擎描述\n2. 或在前面章节补充飞船升级的情节\n3. 可改为"亚光速引擎"以保持一致性',
      manuscriptId: 'manuscript_12',
      location: '第12章第3段'
    },
    {
      id: '2',
      type: 'character',
      status: 'pending',
      chapter: '第8章',
      title: '莉娜的性格转变突兀',
      description: '莉娜在第8章中的行为表现与之前建立的冷静理性形象不符。她突然变得冲动易怒，缺乏合理的性格发展过渡。',
      quote: '"莉娜猛地拍向控制台，怒吼道：\'我们必须现在就出发！\'"',
      suggestion: '1. 增加莉娜内心挣扎的描写\n2. 铺垫导致情绪爆发的事件\n3. 保持角色核心性格特质',
      manuscriptId: 'manuscript_8',
      location: '第8章第5段'
    },
    {
      id: '3',
      type: 'structure',
      status: 'resolved',
      chapter: '第15章',
      title: '章节节奏过快',
      description: '第15章包含了过多的关键情节点，导致节奏过快，读者难以充分消化重要信息。建议拆分或扩展某些场景。',
      resolution: '已将第15章拆分为两个章节，增加了必要的过渡描写。',
      manuscriptId: 'manuscript_15',
      location: '第15章'
    },
    {
      id: '4',
      type: 'logic',
      status: 'pending',
      chapter: '第5章',
      title: '时间线矛盾',
      description: '第5章中提到的事件时间线与第3章的描述存在明显矛盾。建议统一时间设定。',
      quote: '"距离上次遭遇已经过去了三个月，亚历克斯仍然无法忘记那个夜晚..."',
      suggestion: '1. 统一时间线描述\n2. 增加时间过渡的明确标记\n3. 可改为"距离上次遭遇已经过去了一个月"',
      manuscriptId: 'manuscript_5',
      location: '第5章第2段'
    },
    {
      id: '5',
      type: 'character',
      status: 'ignored',
      chapter: '第10章',
      title: '马库斯的对话风格',
      description: '马库斯在第10章中的对话使用了过于现代的俚语，与他作为星际军官的身份设定略有不符。',
      resolution: '作者有意通过现代俚语表现角色的个性特点，决定保留原对话风格。',
      manuscriptId: 'manuscript_10',
      location: '第10章'
    }
  ]);

  // 统计数据
  const reviewStats: ReviewStats = {
    logic: 3,
    structure: 1,
    character: 2,
    language: 0
  };

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 审核优化';
    return () => {
      document.title = originalTitle;
    };
  }, []);

  // 导航项点击处理
  const handleNavItemClick = (navId: string, href: string) => {
    setActiveNavItem(navId);
    if (href !== '#') {
      navigate(href);
    }
  };

  // 运行审核
  const handleRunReview = () => {
    setReviewProgress({ percentage: 0, isRunning: true });
    
    const interval = setInterval(() => {
      setReviewProgress(prev => {
        const newPercentage = prev.percentage + Math.random() * 15 + 5;
        if (newPercentage >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setReviewProgress({ percentage: 100, isRunning: false });
            showNotificationMessage('审核完成！');
          }, 500);
          return { percentage: 100, isRunning: true };
        }
        return { percentage: newPercentage, isRunning: prev.isRunning };
      });
    }, 200);
  };

  // 前往修改
  const handleFixIssue = (manuscriptId: string, location: string) => {
    navigate(`/writing-editor?manuscriptId=${manuscriptId}&location=${encodeURIComponent(location)}`);
  };

  // 忽略问题
  const handleIgnoreIssue = (issueId: string) => {
    setReviewIssues(prev => 
      prev.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: 'ignored' as const }
          : issue
      )
    );
    showNotificationMessage('已忽略此建议');
  };

  // 查看修改
  const handleViewFixed = (manuscriptId: string, location: string) => {
    navigate(`/writing-editor?manuscriptId=${manuscriptId}&location=${encodeURIComponent(location)}`);
  };

  // 查看详情
  const handleViewIgnored = (manuscriptId: string, location: string) => {
    navigate(`/writing-editor?manuscriptId=${manuscriptId}&location=${encodeURIComponent(location)}`);
  };

  // 显示通知
  const showNotificationMessage = (message: string) => {
    setNotificationMessage(message);
    setShowNotification(true);
    
    setTimeout(() => {
      setShowNotification(false);
      setTimeout(() => {
        setNotificationMessage('');
      }, 300);
    }, 3000);
  };

  // 筛选问题
  const filteredIssues = reviewIssues.filter(issue => {
    const typeMatches = issueFilter === 'all' || issue.type === issueFilter;
    const statusMatches = statusFilter === 'all' || issue.status === statusFilter;
    return typeMatches && statusMatches;
  });

  // 获取问题类型标签样式
  const getIssueBadgeClass = (type: string) => {
    switch (type) {
      case 'logic':
        return styles.issueBadgeLogic;
      case 'structure':
        return styles.issueBadgeStructure;
      case 'character':
        return styles.issueBadgeCharacter;
      case 'language':
        return styles.issueBadgeLanguage;
      default:
        return '';
    }
  };

  // 获取问题类型显示名
  const getIssueTypeName = (type: string) => {
    switch (type) {
      case 'logic':
        return '逻辑漏洞';
      case 'structure':
        return '结构问题';
      case 'character':
        return '人物一致性';
      case 'language':
        return '语言风格';
      default:
        return '';
    }
  };

  // 获取状态显示名和样式
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { name: '未处理', class: 'text-xs bg-warning bg-opacity-10 text-warning px-2 py-1 rounded-full' };
      case 'resolved':
        return { name: '已采纳', class: 'text-xs bg-success bg-opacity-10 text-success px-2 py-1 rounded-full' };
      case 'ignored':
        return { name: '已忽略', class: 'text-xs bg-text-secondary bg-opacity-10 text-text-secondary px-2 py-1 rounded-full' };
      default:
        return { name: '', class: '' };
    }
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
                  src="https://s.coze.cn/image/UJC9anEotIc/" 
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
                <Link to="/project-management" className="text-primary hover:text-secondary transition-colors">
                  <i className="fas fa-exchange-alt text-sm"></i>
                </Link>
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
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-idea', '/idea-generation')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-idea' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-lightbulb w-5 text-center mr-3"></i>
                    创意生成
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-character', '/character-management')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-character' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-users w-5 text-center mr-3"></i>
                    角色管理
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-plot', '/plot-design')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-plot' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-sitemap w-5 text-center mr-3"></i>
                    故事线设计
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-scene', '/scene-planning')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-scene' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-map-marked-alt w-5 text-center mr-3"></i>
                    场景规划
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-writing', '/writing-editor')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-writing' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-edit w-5 text-center mr-3"></i>
                    写作编辑器
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-review', '#')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-review' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-spell-check w-5 text-center mr-3"></i>
                    审核优化
                  </button>
                </li>
              </ul>
            </nav>
            
            {/* 全局功能 */}
            <nav>
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">全局功能</h3>
              <ul className="space-y-1">
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-inspiration', '/inspiration-collection')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-inspiration' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-star w-5 text-center mr-3"></i>
                    灵感收集
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-analytics', '/data-analytics')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-analytics' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                    数据分析
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-templates', '/template-management')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-templates' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                    模板管理
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavItemClick('nav-settings', '/user-settings')}
                    className={`${styles.navItem} ${activeNavItem === 'nav-settings' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors w-full text-left`}
                  >
                    <i className="fas fa-cog w-5 text-center mr-3"></i>
                    用户设置
                  </button>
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">审核优化</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>审核优化</span>
                </nav>
              </div>
              <button 
                onClick={handleRunReview}
                className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-play"></i>
                <span>运行审核</span>
              </button>
            </div>
          </div>

          {/* 审核状态区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary">审核状态</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-text-secondary">上次审核：2024年1月15日 14:30</span>
                  <span className="text-xs bg-success bg-opacity-10 text-success px-2 py-1 rounded-full">已完成</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* 逻辑漏洞 */}
                <div className={`${styles.statCard} rounded-lg p-4 text-center`}>
                  <div className="w-12 h-12 bg-danger bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <i className="fas fa-exclamation-triangle text-danger text-xl"></i>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">{reviewStats.logic}</div>
                  <div className="text-sm text-text-secondary">逻辑漏洞</div>
                  <div className="mt-2 text-xs text-danger">需要关注</div>
                </div>

                {/* 结构问题 */}
                <div className={`${styles.statCard} rounded-lg p-4 text-center`}>
                  <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <i className="fas fa-puzzle-piece text-warning text-xl"></i>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">{reviewStats.structure}</div>
                  <div className="text-sm text-text-secondary">结构问题</div>
                  <div className="mt-2 text-xs text-warning">轻微问题</div>
                </div>

                {/* 人物一致性 */}
                <div className={`${styles.statCard} rounded-lg p-4 text-center`}>
                  <div className="w-12 h-12 bg-info bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <i className="fas fa-user-check text-info text-xl"></i>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">{reviewStats.character}</div>
                  <div className="text-sm text-text-secondary">人物一致性</div>
                  <div className="mt-2 text-xs text-info">建议优化</div>
                </div>

                {/* 语言风格 */}
                <div className={`${styles.statCard} rounded-lg p-4 text-center`}>
                  <div className="w-12 h-12 bg-success bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <i className="fas fa-spell-check text-success text-xl"></i>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">{reviewStats.language}</div>
                  <div className="text-sm text-text-secondary">语言风格</div>
                  <div className="mt-2 text-xs text-success">表现良好</div>
                </div>
              </div>
            </div>
          </section>

          {/* 审核建议列表 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card">
              <div className="p-6 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-text-primary">审核建议</h2>
                  <div className="flex items-center space-x-4">
                    <select 
                      value={issueFilter}
                      onChange={(e) => setIssueFilter(e.target.value)}
                      className="text-sm border border-border-light rounded-lg px-3 py-1"
                    >
                      <option value="all">全部类型</option>
                      <option value="logic">逻辑漏洞</option>
                      <option value="structure">结构问题</option>
                      <option value="character">人物一致性</option>
                      <option value="language">语言风格</option>
                    </select>
                    <select 
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="text-sm border border-border-light rounded-lg px-3 py-1"
                    >
                      <option value="all">全部状态</option>
                      <option value="pending">未处理</option>
                      <option value="resolved">已采纳</option>
                      <option value="ignored">已忽略</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="divide-y divide-border-light">
                {filteredIssues.map((issue) => {
                  const statusInfo = getStatusInfo(issue.status);
                  
                  return (
                    <div key={issue.id} className={`${styles.reviewItem} p-6 transition-colors`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <span className={`${getIssueBadgeClass(issue.type)} text-xs px-2 py-1 rounded-full font-medium`}>
                              {getIssueTypeName(issue.type)}
                            </span>
                            <span className="text-xs text-text-secondary">{issue.chapter}</span>
                            <span className={statusInfo.class}>{statusInfo.name}</span>
                          </div>
                          <h3 className="font-medium text-text-primary mb-2">{issue.title}</h3>
                          <p className="text-sm text-text-secondary mb-3">{issue.description}</p>
                          
                          {issue.quote && (
                            <div className="bg-bg-secondary rounded-lg p-3 mb-4">
                              <p className="text-sm text-text-primary italic">{issue.quote}</p>
                            </div>
                          )}
                          
                          {issue.status === 'pending' && issue.suggestion && (
                            <div className="bg-primary bg-opacity-5 rounded-lg p-3">
                              <h4 className="text-sm font-medium text-primary mb-1">AI建议：</h4>
                              <p className="text-sm text-text-secondary whitespace-pre-line">{issue.suggestion}</p>
                            </div>
                          )}
                          
                          {issue.status === 'resolved' && issue.resolution && (
                            <div className="bg-success bg-opacity-5 rounded-lg p-3">
                              <h4 className="text-sm font-medium text-success mb-1">已采纳建议：</h4>
                              <p className="text-sm text-text-secondary">{issue.resolution}</p>
                            </div>
                          )}
                          
                          {issue.status === 'ignored' && issue.resolution && (
                            <div className="bg-text-secondary bg-opacity-5 rounded-lg p-3">
                              <h4 className="text-sm font-medium text-text-secondary mb-1">已忽略原因：</h4>
                              <p className="text-sm text-text-secondary">{issue.resolution}</p>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex flex-col space-y-2 ml-6">
                          {issue.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => handleFixIssue(issue.manuscriptId, issue.location)}
                                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg text-sm transition-colors"
                              >
                                前往修改
                              </button>
                              <button 
                                onClick={() => handleIgnoreIssue(issue.id)}
                                className="border border-border-light text-text-secondary px-4 py-2 rounded-lg text-sm hover:bg-bg-secondary transition-colors"
                              >
                                忽略
                              </button>
                            </>
                          )}
                          
                          {issue.status === 'resolved' && (
                            <button 
                              onClick={() => handleViewFixed(issue.manuscriptId, issue.location)}
                              className="bg-success hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                            >
                              查看修改
                            </button>
                          )}
                          
                          {issue.status === 'ignored' && (
                            <button 
                              onClick={() => handleViewIgnored(issue.manuscriptId, issue.location)}
                              className="bg-text-secondary hover:bg-gray-500 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                            >
                              查看详情
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 优化总结 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-4">优化总结</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-text-primary mb-3">整体评价</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">逻辑连贯性</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-warning h-2 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">良好</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">人物塑造</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-info h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">优秀</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">结构完整性</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: '80%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">良好</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">语言表达</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-success h-2 rounded-full" style={{ width: '92%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">优秀</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-text-primary mb-3">AI优化建议</h3>
                  <div className="space-y-3">
                    <div className="bg-primary bg-opacity-5 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-primary mb-1">优先处理：</h4>
                      <p className="text-sm text-text-secondary">解决飞船技术设定矛盾，这是影响读者理解的关键问题。</p>
                    </div>
                    <div className="bg-info bg-opacity-5 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-info mb-1">次要优化：</h4>
                      <p className="text-sm text-text-secondary">调整莉娜的性格转变，增加过渡描写使人物更立体。</p>
                    </div>
                    <div className="bg-success bg-opacity-5 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-success mb-1">优势保持：</h4>
                      <p className="text-sm text-text-secondary">继续保持当前的语言风格和叙事节奏，整体表现优秀。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 审核中模态框 */}
      {reviewProgress.isRunning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`fas fa-spinner ${styles.loadingSpinner} text-primary text-2xl`}></i>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">正在进行AI审核</h3>
              <p className="text-sm text-text-secondary mb-6">请稍候，AI正在分析您的小说内容...</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`${styles.progressBar} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${reviewProgress.percentage}%` }}
                ></div>
              </div>
              <p className="text-xs text-text-secondary mt-2">{Math.round(reviewProgress.percentage)}%</p>
            </div>
          </div>
        </div>
      )}

      {/* 通知组件 */}
      {notificationMessage && (
        <div className={`${styles.notification} ${showNotification ? styles.notificationShow : ''}`}>
          {notificationMessage}
        </div>
      )}
    </div>
  );
};

export default ReviewOptimizationPage;

