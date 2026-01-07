

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface ThemeSuggestion {
  id: string;
  title: string;
  description: string;
  tags: string[];
  selected: boolean;
}

interface LoglineOption {
  id: string;
  text: string;
  style: string;
  time: string;
  selected: boolean;
}

interface GenreOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  tags: string[];
  selected: boolean;
}

const IdeaGenerationPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 状态管理
  const [isAIProcessingModalVisible, setIsAIProcessingModalVisible] = useState(false);
  const [themeKeywords, setThemeKeywords] = useState('太空探索、未来科技、人类与AI的关系');
  const [selectedLoglineStyle, setSelectedLoglineStyle] = useState('经典好莱坞');
  const [coreThemeText, setCoreThemeText] = useState('科技发展与人性本质的平衡，探索未知的勇气与智慧，以及在浩瀚宇宙中寻找人类存在的意义。');
  const [coreConflictText, setCoreConflictText] = useState('人类对科技的依赖与对人性本质的坚守之间的冲突，以及在面对未知文明时如何保持开放与警惕的平衡。');
  const [emotionalTones, setEmotionalTones] = useState({
    hope: 80,
    excitement: 75,
    mystery: 60,
    tension: 50
  });

  // 主题建议数据
  const [themeSuggestions, setThemeSuggestions] = useState<ThemeSuggestion[]>([
    {
      id: '1',
      title: '《星际迷航：新纪元》',
      description: '在遥远的未来，人类与AI携手探索未知星系，却发现了一个能够改变时间线的神秘文明遗迹。当科技发展到极致，我们是否还能保持人性的本质？',
      tags: ['太空歌剧', 'AI伦理', '时间悖论'],
      selected: true
    },
    {
      id: '2',
      title: '《量子跃迁：人类的下一步》',
      description: '当人类掌握了量子技术，能够在平行宇宙间穿梭，每个选择都会创造新的现实。主角必须在无数可能性中找到拯救地球的正确路径。',
      tags: ['量子物理', '平行宇宙', '多重现实'],
      selected: false
    },
    {
      id: '3',
      title: '《银河联邦的黄昏》',
      description: '曾经辉煌的银河联邦面临解体，各个星球开始独立。一个年轻的外交官必须在政治阴谋和星际战争中寻找重建和平的方法。',
      tags: ['政治科幻', '星际政治', '文明兴衰'],
      selected: false
    }
  ]);

  // 小说类型数据
  const [genreOptions, setGenreOptions] = useState<GenreOption[]>([
    {
      id: 'scifi',
      title: '科幻小说',
      description: '以科学技术为基础，探索未来可能性的文学作品',
      icon: 'fas fa-rocket',
      color: 'primary',
      tags: ['太空', 'AI', '未来'],
      selected: true
    },
    {
      id: 'fantasy',
      title: '奇幻小说',
      description: '包含魔法、神话生物和超自然元素的虚构故事',
      icon: 'fas fa-dragon',
      color: 'secondary',
      tags: ['魔法', '神话', '冒险'],
      selected: false
    },
    {
      id: 'mystery',
      title: '悬疑小说',
      description: '以解谜和推理为核心的紧张刺激故事',
      icon: 'fas fa-search',
      color: 'tertiary',
      tags: ['推理', '神秘', '惊悚'],
      selected: false
    },
    {
      id: 'romance',
      title: '言情小说',
      description: '以爱情关系为主要情节的情感故事',
      icon: 'fas fa-heart',
      color: 'warning',
      tags: ['爱情', '情感', '关系'],
      selected: false
    },
    {
      id: 'historical',
      title: '历史小说',
      description: '以特定历史时期为背景的虚构故事',
      icon: 'fas fa-crown',
      color: 'info',
      tags: ['历史', '战争', '文化'],
      selected: false
    },
    {
      id: 'action',
      title: '动作冒险',
      description: '充满刺激动作场面和冒险元素的故事',
      icon: 'fas fa-bolt',
      color: 'danger',
      tags: ['动作', '冒险', '刺激'],
      selected: false
    }
  ]);

  // 梗概选项数据
  const [loglineOptions, setLoglineOptions] = useState<LoglineOption[]>([
    {
      id: '1',
      text: '当人类与AI携手探索未知星系时，他们发现了一个能够改变时间线的神秘文明遗迹，必须在科技进步与人性本质之间做出艰难抉择。',
      style: '经典好莱坞',
      time: '2分钟前',
      selected: true
    },
    {
      id: '2',
      text: '在星际迷航的新纪元中，人类外交官亚历克斯·陈与AI伙伴莉娜必须解开古老文明的时间悖论，同时面对银河联邦的政治阴谋。',
      style: '经典好莱坞',
      time: '2分钟前',
      selected: false
    },
    {
      id: '3',
      text: '当量子技术让人类能够穿越平行宇宙，一个年轻的科学家发现每个选择都会创造新的现实，而她的决定可能拯救或毁灭无数世界。',
      style: '经典好莱坞',
      time: '2分钟前',
      selected: false
    }
  ]);

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 创意生成';
    return () => { document.title = originalTitle; };
  }, []);

  // 显示AI处理模态框
  const showAIProcessingModal = () => {
    setIsAIProcessingModalVisible(true);
  };

  // 隐藏AI处理模态框
  const hideAIProcessingModal = () => {
    setIsAIProcessingModalVisible(false);
  };

  // 显示通知
  const showNotification = (message: string) => {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 bg-success text-white px-4 py-2 rounded-lg shadow-lg z-50 ${styles.fadeIn}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 3000);
  };

  // 处理主题生成
  const handleGenerateThemes = () => {
    showAIProcessingModal();
    
    setTimeout(() => {
      hideAIProcessingModal();
      showNotification('主题生成完成！');
    }, 2000);
  };

  // 处理主题选择
  const handleThemeSelection = (selectedId: string) => {
    setThemeSuggestions(prev => prev.map(theme => ({
      ...theme,
      selected: theme.id === selectedId
    })));
  };

  // 处理小说类型选择
  const handleGenreSelection = (selectedId: string) => {
    setGenreOptions(prev => prev.map(genre => ({
      ...genre,
      selected: genre.id === selectedId
    })));
  };

  // 处理梗概风格选择
  const handleLoglineStyleSelection = (style: string) => {
    setSelectedLoglineStyle(style);
  };

  // 处理梗概生成
  const handleGenerateLoglines = () => {
    showAIProcessingModal();
    
    setTimeout(() => {
      hideAIProcessingModal();
      showNotification('梗概生成完成！');
    }, 2000);
  };

  // 处理梗概重新生成
  const handleRegenerateLoglines = () => {
    showAIProcessingModal();
    
    setTimeout(() => {
      hideAIProcessingModal();
      showNotification('梗概重新生成完成！');
    }, 2000);
  };

  // 处理梗概选择
  const handleLoglineSelection = (selectedId: string) => {
    setLoglineOptions(prev => prev.map(logline => ({
      ...logline,
      selected: logline.id === selectedId
    })));
  };

  // 处理核心主题优化
  const handleAIEnhanceTheme = () => {
    showAIProcessingModal();
    
    setTimeout(() => {
      hideAIProcessingModal();
      showNotification('核心主题优化完成！');
    }, 2000);
  };

  // 处理核心主题保存
  const handleSaveTheme = () => {
    showNotification('核心主题已保存！');
  };

  // 处理情感基调滑块变化
  const handleEmotionalToneChange = (tone: keyof typeof emotionalTones, value: number) => {
    setEmotionalTones(prev => ({
      ...prev,
      [tone]: value
    }));
  };

  // 获取情感基调滑块样式
  const getSliderStyle = (value: number) => {
    return {
      background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${value}%, #e2e8f0 ${value}%, #e2e8f0 100%)`
    };
  };

  // 获取标签颜色类
  const getTagColorClass = (index: number) => {
    const colorClasses = ['bg-primary', 'bg-secondary', 'bg-tertiary'];
    return colorClasses[index % colorClasses.length];
  };

  // 获取类型颜色类
  const getGenreColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      primary: 'text-primary',
      secondary: 'text-secondary',
      tertiary: 'text-tertiary',
      warning: 'text-warning',
      info: 'text-info',
      danger: 'text-danger'
    };
    return colorMap[color] || 'text-primary';
  };

  // 获取类型悬停颜色类
  const getGenreHoverColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      primary: 'hover:border-primary hover:bg-primary hover:bg-opacity-5',
      secondary: 'hover:border-secondary hover:bg-secondary hover:bg-opacity-5',
      tertiary: 'hover:border-tertiary hover:bg-tertiary hover:bg-opacity-5',
      warning: 'hover:border-warning hover:bg-warning hover:bg-opacity-5',
      info: 'hover:border-info hover:bg-info hover:bg-opacity-5',
      danger: 'hover:border-danger hover:bg-danger hover:bg-opacity-5'
    };
    return colorMap[color] || '';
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
                  src="https://s.coze.cn/image/-zSy6bYswq8/" 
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
                  <span className="text-xs">进度: 15%</span>
                  <i className="fas fa-chevron-right text-xs"></i>
                </div>
              </div>
            </div>
            
            {/* 项目内导航 */}
            <nav className="mb-6">
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">创作流程</h3>
              <ul className="space-y-1">
                <li>
                  <a 
                    href="#" 
                    className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-lightbulb w-5 text-center mr-3"></i>
                    创意生成
                  </a>
                </li>
                <li>
                  <Link 
                    to="/character-management" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-users w-5 text-center mr-3"></i>
                    角色管理
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/plot-design" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-sitemap w-5 text-center mr-3"></i>
                    故事线设计
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/scene-planning" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-map-marked-alt w-5 text-center mr-3"></i>
                    场景规划
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/writing-editor" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-edit w-5 text-center mr-3"></i>
                    写作编辑器
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/review-optimization" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-spell-check w-5 text-center mr-3"></i>
                    审核优化
                  </Link>
                </li>
              </ul>
            </nav>
            
            {/* 项目设置 */}
            <nav>
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">项目设置</h3>
              <ul className="space-y-1">
                <li>
                  <Link 
                    to="/goal-tracking" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-target w-5 text-center mr-3"></i>
                    创作目标
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/collaboration-settings" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-users-cog w-5 text-center mr-3"></i>
                    协作设置
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/share-work" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-share-alt w-5 text-center mr-3"></i>
                    作品分享
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/copyright-protection" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-copyright w-5 text-center mr-3"></i>
                    版权保护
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">创意生成</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>创意生成</span>
                </nav>
              </div>
              <Link 
                to="/character-management"
                className="bg-success hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-check"></i>
                <span>完成创意</span>
              </Link>
            </div>
          </div>

          {/* 主题 Brainstorming 区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary flex items-center">
                  <i className="fas fa-lightbulb text-primary mr-3"></i>
                  主题 Brainstorming
                </h2>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-warning rounded-full"></div>
                  <span className="text-sm text-text-secondary">进行中</span>
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="theme-keywords" className="block text-sm font-medium text-text-primary mb-3">
                  输入关键词或想法，AI将为你生成相关主题
                </label>
                <div className="flex space-x-3">
                  <input 
                    type="text" 
                    id="theme-keywords"
                    placeholder="例如：太空探索、时间旅行、人工智能..."
                    className="flex-1 px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={themeKeywords}
                    onChange={(e) => setThemeKeywords(e.target.value)}
                  />
                  <button 
                    onClick={handleGenerateThemes}
                    className="bg-primary hover:bg-secondary text-white px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-magic"></i>
                    <span>AI生成</span>
                  </button>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-md font-medium text-text-primary">AI生成的主题建议</h3>
                  <span className="text-sm text-text-secondary">点击选择你喜欢的主题</span>
                </div>
                <div className="space-y-3">
                  {themeSuggestions.map((theme) => (
                    <div 
                      key={theme.id}
                      onClick={() => handleThemeSelection(theme.id)}
                      className={`${styles.aiSuggestionItem} ${theme.selected ? styles.aiSuggestionItemSelected : ''} border rounded-lg p-4 cursor-pointer`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-text-primary mb-2">{theme.title}</h4>
                          <p className="text-sm text-text-secondary mb-3">
                            {theme.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {theme.tags.map((tag, index) => (
                              <span 
                                key={index}
                                className={`text-xs ${getTagColorClass(index)} bg-opacity-10 px-2 py-1 rounded-full`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        {theme.selected && (
                          <div className="ml-4">
                            <i className="fas fa-check-circle text-primary text-xl"></i>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-primary bg-opacity-5 border border-primary rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-primary"></i>
                  <div>
                    <h4 className="font-medium text-text-primary">已选择主题</h4>
                    <p className="text-sm text-text-secondary">
                      {themeSuggestions.find(t => t.selected)?.title || ''}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 类型选择器区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary flex items-center">
                  <i className="fas fa-tags text-secondary mr-3"></i>
                  小说类型选择
                </h2>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-text-secondary">已完成</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {genreOptions.map((genre) => (
                  <div 
                    key={genre.id}
                    onClick={() => handleGenreSelection(genre.id)}
                    className={`${styles.genreOption} ${genre.selected ? styles.genreOptionSelected : ''} border rounded-lg p-4 cursor-pointer transition-all ${!genre.selected ? getGenreHoverColorClass(genre.color) : ''}`}
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <i className={`${genre.icon} ${getGenreColorClass(genre.color)} text-xl`}></i>
                      <h3 className="font-medium text-text-primary">{genre.title}</h3>
                    </div>
                    <p className="text-sm text-text-secondary mb-3">
                      {genre.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {genre.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className={`text-xs ${getGenreColorClass(genre.color)} bg-opacity-10 px-2 py-1 rounded-full`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 一句话梗概生成器区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary flex items-center">
                  <i className="fas fa-quote-left text-tertiary mr-3"></i>
                  一句话梗概生成器
                </h2>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-warning rounded-full"></div>
                  <span className="text-sm text-text-secondary">进行中</span>
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-primary mb-3">
                  选择梗概风格
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                  {['经典好莱坞', '文学性', '悬念式', '史诗式'].map((style) => (
                    <button 
                      key={style}
                      onClick={() => handleLoglineStyleSelection(style)}
                      className={`${styles.loglineStyleBtn} ${selectedLoglineStyle === style ? styles.loglineStyleSelected : 'bg-white border border-border-light hover:border-primary hover:text-primary'} px-4 py-2 rounded-lg text-sm transition-colors`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <button 
                    onClick={handleGenerateLoglines}
                    className="bg-primary hover:bg-secondary text-white px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-magic"></i>
                    <span>生成梗概</span>
                  </button>
                  <button 
                    onClick={handleRegenerateLoglines}
                    className="bg-white border border-border-light hover:border-primary text-text-primary hover:text-primary px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-redo"></i>
                    <span>重新生成</span>
                  </button>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-md font-medium text-text-primary">AI生成的一句话梗概</h3>
                  <span className="text-sm text-text-secondary">点击选择最符合你想法的梗概</span>
                </div>
                <div className="space-y-3">
                  {loglineOptions.map((logline) => (
                    <div 
                      key={logline.id}
                      onClick={() => handleLoglineSelection(logline.id)}
                      className={`${styles.loglineOption} ${logline.selected ? styles.loglineOptionSelected : 'border border-border-light hover:border-primary hover:bg-primary hover:bg-opacity-5'} rounded-lg p-4 cursor-pointer`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-text-primary mb-2">
                            {logline.text}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-text-secondary">
                            <span><i className="fas fa-tag mr-1"></i>{logline.style}</span>
                            <span><i className="fas fa-clock mr-1"></i>{logline.time}</span>
                          </div>
                        </div>
                        {logline.selected && (
                          <div className="ml-4">
                            <i className="fas fa-check-circle text-primary text-xl"></i>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-primary bg-opacity-5 border border-primary rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-primary"></i>
                  <div>
                    <h4 className="font-medium text-text-primary">已选择梗概</h4>
                    <p className="text-sm text-text-secondary">
                      {loglineOptions.find(l => l.selected)?.text || ''}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 核心主题确定区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary flex items-center">
                  <i className="fas fa-compass text-warning mr-3"></i>
                  核心主题确定
                </h2>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-warning rounded-full"></div>
                  <span className="text-sm text-text-secondary">进行中</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="core-theme-input" className="block text-sm font-medium text-text-primary mb-3">
                    故事的核心主题是什么？
                  </label>
                  <textarea 
                    id="core-theme-input"
                    rows={3}
                    placeholder="例如：科技与人性的平衡、探索未知的勇气、权力与道德的冲突..."
                    className="w-full px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    value={coreThemeText}
                    onChange={(e) => setCoreThemeText(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-3">
                    故事的情感基调是什么？
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {Object.entries(emotionalTones).map(([tone, value]) => (
                      <div key={tone} className="flex items-center space-x-3">
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={value}
                          onChange={(e) => handleEmotionalToneChange(tone as keyof typeof emotionalTones, parseInt(e.target.value))}
                          className="flex-1"
                          style={getSliderStyle(value)}
                        />
                        <span className="text-sm text-text-secondary capitalize">{tone}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label htmlFor="core-conflict-input" className="block text-sm font-medium text-text-primary mb-3">
                    故事的核心冲突是什么？
                  </label>
                  <textarea 
                    id="core-conflict-input"
                    rows={3}
                    placeholder="例如：主角内心的挣扎、与外部环境的对抗、价值观的冲突..."
                    className="w-full px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    value={coreConflictText}
                    onChange={(e) => setCoreConflictText(e.target.value)}
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-border-light">
                  <button 
                    onClick={handleAIEnhanceTheme}
                    className="bg-white border border-border-light hover:border-primary text-text-primary hover:text-primary px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-magic"></i>
                    <span>AI优化</span>
                  </button>
                  <button 
                    onClick={handleSaveTheme}
                    className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-save"></i>
                    <span>保存</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* AI处理中模态框 */}
      {isAIProcessingModalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`fas fa-magic text-primary text-2xl ${styles.loadingSpinner}`}></i>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">AI正在为你创作</h3>
              <p className="text-sm text-text-secondary mb-6">请稍等片刻，AI正在生成精彩的创意内容...</p>
              <div className="animate-pulse">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full w-1/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeaGenerationPage;

