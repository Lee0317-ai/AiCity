

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';
import { InspirationItem, NewInspirationFormData, EditInspirationFormData, TransformInspirationFormData } from './types';

const InspirationCollectionPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 页面标题设置
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 灵感收集与管理';
    return () => { document.title = originalTitle; };
  }, []);

  // 状态管理
  const [isNewInspirationModalVisible, setIsNewInspirationModalVisible] = useState(false);
  const [isEditInspirationModalVisible, setIsEditInspirationModalVisible] = useState(false);
  const [isTransformInspirationModalVisible, setIsTransformInspirationModalVisible] = useState(false);
  const [isInspirationDetailDrawerVisible, setIsInspirationDetailDrawerVisible] = useState(false);
  const [isDeleteConfirmationModalVisible, setIsDeleteConfirmationModalVisible] = useState(false);
  
  const [inspirationSearchTerm, setInspirationSearchTerm] = useState('');
  const [typeFilterValue, setTypeFilterValue] = useState('');
  const [tagFilterValue, setTagFilterValue] = useState('');
  
  const [currentEditingInspirationId, setCurrentEditingInspirationId] = useState('');
  const [currentTransformingInspirationId, setCurrentTransformingInspirationId] = useState('');
  const [inspirationToDeleteId, setInspirationToDeleteId] = useState('');
  const [selectedInspirationDetailId, setSelectedInspirationDetailId] = useState('');
  
  const [newInspirationFormData, setNewInspirationFormData] = useState<NewInspirationFormData>({
    type: '',
    title: '',
    content: '',
    tags: ''
  });
  
  const [editInspirationFormData, setEditInspirationFormData] = useState<EditInspirationFormData>({
    id: '',
    type: '',
    title: '',
    content: '',
    tags: ''
  });
  
  const [transformInspirationFormData, setTransformInspirationFormData] = useState<TransformInspirationFormData>({
    id: '',
    targetType: '',
    targetProject: ''
  });

  // 模拟灵感数据
  const [inspirationItems, setInspirationItems] = useState<InspirationItem[]>([
    {
      id: 'insp-001',
      type: 'text',
      title: '星际战争中的道德困境',
      content: '在未来的星际战争中，人类舰队面临一个艰难的选择：为了保护地球，是否应该牺牲一个无辜的外星文明？这个道德困境可以作为故事的核心冲突...',
      tags: ['科幻', '道德', '冲突'],
      created: '2024-01-15 14:30'
    },
    {
      id: 'insp-002',
      type: 'image',
      title: '未来都市的垂直花园',
      content: '垂直花园建筑可以作为科幻小说中的重要场景设定，展现环保与科技的结合',
      tags: ['场景', '科幻', '环保'],
      created: '2024-01-14 09:15',
      imageUrl: 'https://s.coze.cn/image/pXbyQaTF0UA/'
    },
    {
      id: 'insp-003',
      type: 'link',
      title: 'AI与人类协作的未来',
      content: '这个TED演讲探讨了AI如何成为人类的创意伙伴，对角色设计有启发',
      tags: ['AI', '角色', '未来'],
      created: '2024-01-13 16:45',
      linkUrl: 'https://ted.com'
    },
    {
      id: 'insp-004',
      type: 'voice',
      title: '角色对话灵感',
      content: '记录了一些有趣的对话片段，可以作为角色对话的参考素材',
      tags: ['对话', '角色', '语音'],
      created: '2024-01-12 20:10',
      audioUrl: '#'
    },
    {
      id: 'insp-005',
      type: 'mindmap',
      title: '故事分支结构',
      content: '关于故事多线叙事的结构设计，包含多个可能的情节发展方向',
      tags: ['情节', '结构', '分支'],
      created: '2024-01-11 11:20'
    },
    {
      id: 'insp-006',
      type: 'text',
      title: '时间循环的哲学思考',
      content: '如果时间可以循环，角色如何面对重复的人生？这种设定可以深入探讨命运、自由意志和人生意义的哲学问题...',
      tags: ['哲学', '时间', '设定'],
      created: '2024-01-10 13:55'
    }
  ]);

  // 工具函数
  const getTypeName = (type: string): string => {
    const typeMap: Record<string, string> = {
      'text': '文本',
      'image': '图片',
      'link': '链接',
      'voice': '语音',
      'mindmap': '思维导图'
    };
    return typeMap[type] || type;
  };

  const getTypeBadgeClass = (type: string): string => {
    const classMap: Record<string, string> = {
      'text': styles.typeText,
      'image': styles.typeImage,
      'link': styles.typeLink,
      'voice': styles.typeVoice,
      'mindmap': styles.typeMindmap
    };
    return classMap[type] || '';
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

  const filterInspirations = (): InspirationItem[] => {
    return inspirationItems.filter(item => {
      const matchesSearch = !inspirationSearchTerm || 
        item.title.toLowerCase().includes(inspirationSearchTerm.toLowerCase()) ||
        item.content.toLowerCase().includes(inspirationSearchTerm.toLowerCase());
      
      const matchesType = !typeFilterValue || item.type === typeFilterValue;
      
      const matchesTag = !tagFilterValue || item.tags.includes(tagFilterValue);
      
      return matchesSearch && matchesType && matchesTag;
    });
  };

  const handleNewInspirationSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    showNotification('灵感创建成功！');
    setIsNewInspirationModalVisible(false);
    setNewInspirationFormData({
      type: '',
      title: '',
      content: '',
      tags: ''
    });
  };

  const handleEditInspirationSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    showNotification('灵感更新成功！');
    setIsEditInspirationModalVisible(false);
  };

  const handleTransformInspirationSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    showNotification('灵感转化成功！');
    setIsTransformInspirationModalVisible(false);
  };

  const handleDeleteInspirationConfirm = (): void => {
    if (inspirationToDeleteId) {
      setInspirationItems(prevItems => 
        prevItems.filter(item => item.id !== inspirationToDeleteId)
      );
      showNotification('灵感删除成功！');
      setIsDeleteConfirmationModalVisible(false);
      setInspirationToDeleteId('');
    }
  };

  const handleEditInspirationClick = (inspirationId: string): void => {
    const inspiration = inspirationItems.find(item => item.id === inspirationId);
    if (inspiration) {
      setEditInspirationFormData({
        id: inspiration.id,
        type: inspiration.type,
        title: inspiration.title,
        content: inspiration.content,
        tags: inspiration.tags.join(',')
      });
      setIsEditInspirationModalVisible(true);
    }
  };

  const handleTransformInspirationClick = (inspirationId: string): void => {
    setTransformInspirationFormData({
      id: inspirationId,
      targetType: '',
      targetProject: ''
    });
    setIsTransformInspirationModalVisible(true);
  };

  const handleInspirationCardClick = (inspirationId: string): void => {
    setSelectedInspirationDetailId(inspirationId);
    setIsInspirationDetailDrawerVisible(true);
  };

  const handleDeleteInspirationClick = (inspirationId: string): void => {
    setInspirationToDeleteId(inspirationId);
    setIsDeleteConfirmationModalVisible(true);
  };

  const handleModalOverlayClick = (): void => {
    setIsNewInspirationModalVisible(false);
    setIsEditInspirationModalVisible(false);
    setIsTransformInspirationModalVisible(false);
    setIsInspirationDetailDrawerVisible(false);
    setIsDeleteConfirmationModalVisible(false);
    setInspirationToDeleteId('');
  };

  const renderInspirationDetail = (): React.ReactNode => {
    const inspiration = inspirationItems.find(item => item.id === selectedInspirationDetailId);
    if (!inspiration) {
      return <div>加载中...</div>;
    }

    return (
      <div className="space-y-4">
        <div>
          <span className={`${styles.typeBadge} ${getTypeBadgeClass(inspiration.type)}`}>
            {getTypeName(inspiration.type)}
          </span>
        </div>
        <h2 className="text-xl font-semibold text-text-primary">{inspiration.title}</h2>
        <div className="prose max-w-none text-text-secondary">
          <p>{inspiration.content}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {inspiration.tags.map((tag, index) => (
            <span key={index} className={styles.tagItem}>{tag}</span>
          ))}
        </div>
        <div className="text-sm text-text-secondary">
          创建时间：{inspiration.created}
        </div>
      </div>
    );
  };

  const renderInspirationCard = (inspiration: InspirationItem): React.ReactNode => {
    return (
      <div 
        key={inspiration.id}
        className={`${styles.inspirationCard} rounded-xl p-6 cursor-pointer`}
        onClick={() => handleInspirationCardClick(inspiration.id)}
      >
        <div className="flex items-start justify-between mb-4">
          <span className={`${styles.typeBadge} ${getTypeBadgeClass(inspiration.type)}`}>
            {getTypeName(inspiration.type)}
          </span>
          <div className="flex items-center space-x-2">
            <button 
              className="p-1 text-text-secondary hover:text-primary transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleEditInspirationClick(inspiration.id);
              }}
            >
              <i className="fas fa-edit text-sm"></i>
            </button>
            <button 
              className="p-1 text-text-secondary hover:text-danger transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteInspirationClick(inspiration.id);
              }}
            >
              <i className="fas fa-trash text-sm"></i>
            </button>
          </div>
        </div>
        
        {inspiration.type === 'image' && inspiration.imageUrl && (
          <div className="mb-3">
            <img 
              src={inspiration.imageUrl}
              alt={inspiration.title}
              className="w-full h-32 object-cover rounded-lg"
            />
          </div>
        )}
        
        {inspiration.type === 'link' && (
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-link text-blue-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary">{inspiration.title}</h3>
              <p className="text-xs text-text-secondary">ted.com</p>
            </div>
          </div>
        )}
        
        {inspiration.type === 'voice' && (
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-microphone text-pink-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary">{inspiration.title}</h3>
              <p className="text-xs text-text-secondary">音频笔记 · 2:30</p>
            </div>
          </div>
        )}
        
        {inspiration.type === 'mindmap' && (
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-project-diagram text-purple-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary">{inspiration.title}</h3>
              <p className="text-xs text-text-secondary">思维导图文件</p>
            </div>
          </div>
        )}
        
        {inspiration.type === 'text' && (
          <h3 className="font-medium text-text-primary mb-2 line-clamp-2">{inspiration.title}</h3>
        )}
        
        <p className={`text-sm text-text-secondary mb-4 ${inspiration.type === 'text' ? 'line-clamp-3' : 'line-clamp-2'}`}>
          {inspiration.content}
        </p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {inspiration.tags.map((tag, index) => (
            <span key={index} className={styles.tagItem}>{tag}</span>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>{inspiration.created}</span>
          <button 
            className="text-primary hover:text-secondary"
            onClick={(e) => {
              e.stopPropagation();
              handleTransformInspirationClick(inspiration.id);
            }}
          >
            <i className="fas fa-magic mr-1"></i>
            转化
          </button>
        </div>
      </div>
    );
  };

  const filteredInspirations = filterInspirations();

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
                  src="https://s.coze.cn/image/D44sN_xxdcM/" 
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
        <aside className={`fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-border-light ${styles.sidebarTransition} z-40`}>
          <div className="p-4">
            {/* 全局功能导航 */}
            <nav>
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">全局功能</h3>
              <ul className="space-y-1">
                <li>
                  <Link 
                    to="/dashboard" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-home w-5 text-center mr-3"></i>
                    工作台
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/inspiration-collection" 
                    className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-star w-5 text-center mr-3"></i>
                    灵感收集
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/data-analytics" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                    数据分析
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/template-management" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                    模板管理
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/user-settings" 
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">灵感收集与管理</h1>
                <nav className="text-sm text-text-secondary">
                  <span>全局功能</span>
                  <span className="mx-2">/</span>
                  <span>灵感收集</span>
                </nav>
              </div>
              <button 
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                onClick={() => setIsNewInspirationModalVisible(true)}
              >
                <i className="fas fa-plus"></i>
                <span>新建灵感</span>
              </button>
            </div>
          </div>

          {/* 工具栏区域 */}
          <div className="bg-white rounded-xl shadow-card p-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* 搜索框 */}
              <div className="flex-1 lg:max-w-md">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="搜索灵感内容、标签..." 
                    className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={inspirationSearchTerm}
                    onChange={(e) => setInspirationSearchTerm(e.target.value)}
                  />
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"></i>
                </div>
              </div>
              
              {/* 筛选条件 */}
              <div className="flex flex-wrap items-center space-x-4">
                {/* 类型筛选 */}
                <div className="flex items-center space-x-2">
                  <label htmlFor="type-filter" className="text-sm text-text-secondary">类型:</label>
                  <select 
                    id="type-filter" 
                    className="text-sm border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={typeFilterValue}
                    onChange={(e) => setTypeFilterValue(e.target.value)}
                  >
                    <option value="">全部类型</option>
                    <option value="text">文本</option>
                    <option value="image">图片</option>
                    <option value="link">链接</option>
                    <option value="voice">语音</option>
                    <option value="mindmap">思维导图</option>
                  </select>
                </div>
                
                {/* 标签筛选 */}
                <div className="flex items-center space-x-2">
                  <label htmlFor="tag-filter" className="text-sm text-text-secondary">标签:</label>
                  <select 
                    id="tag-filter" 
                    className="text-sm border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={tagFilterValue}
                    onChange={(e) => setTagFilterValue(e.target.value)}
                  >
                    <option value="">全部标签</option>
                    <option value="科幻">科幻</option>
                    <option value="角色">角色</option>
                    <option value="情节">情节</option>
                    <option value="世界观">世界观</option>
                    <option value="对话">对话</option>
                  </select>
                </div>
                
                {/* 批量操作 */}
                <div className="flex items-center space-x-2">
                  <button 
                    className="text-sm text-danger hover:text-red-700 px-3 py-2 border border-danger rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50" 
                    disabled
                  >
                    <i className="fas fa-trash mr-1"></i>
                    批量删除
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 灵感列表 */}
          <div className="mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredInspirations.map(inspiration => renderInspirationCard(inspiration))}
            </div>
          </div>

          {/* 分页区域 */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              显示 1-6 条，共 24 条记录
            </div>
            <div className="flex items-center space-x-2">
              <button 
                className="px-3 py-2 text-sm border border-border-light rounded-lg hover:bg-bg-secondary transition-colors disabled:opacity-50" 
                disabled
                onClick={() => showNotification('跳转到上一页')}
              >
                <i className="fas fa-chevron-left mr-1"></i>
                上一页
              </button>
              <button className="px-3 py-2 text-sm bg-primary text-white rounded-lg">1</button>
              <button className="px-3 py-2 text-sm border border-border-light rounded-lg hover:bg-bg-secondary transition-colors">2</button>
              <button className="px-3 py-2 text-sm border border-border-light rounded-lg hover:bg-bg-secondary transition-colors">3</button>
              <span className="px-2 text-text-secondary">...</span>
              <button className="px-3 py-2 text-sm border border-border-light rounded-lg hover:bg-bg-secondary transition-colors">4</button>
              <button 
                className="px-3 py-2 text-sm border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                onClick={() => showNotification('跳转到下一页')}
              >
                下一页
                <i className="fas fa-chevron-right ml-1"></i>
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* 新建灵感模态框 */}
      {isNewInspirationModalVisible && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={handleModalOverlayClick}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-border-light">
                <h3 className="text-lg font-semibold text-text-primary">新建灵感</h3>
              </div>
              <div className="p-6">
                <form onSubmit={handleNewInspirationSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="inspiration-type" className="block text-sm font-medium text-text-primary mb-2">灵感类型 *</label>
                    <select 
                      id="inspiration-type" 
                      name="type" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      required
                      value={newInspirationFormData.type}
                      onChange={(e) => setNewInspirationFormData(prev => ({ ...prev, type: e.target.value }))}
                    >
                      <option value="">请选择类型</option>
                      <option value="text">文本</option>
                      <option value="image">图片</option>
                      <option value="link">链接</option>
                      <option value="voice">语音</option>
                      <option value="mindmap">思维导图</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="inspiration-title" className="block text-sm font-medium text-text-primary mb-2">标题 *</label>
                    <input 
                      type="text" 
                      id="inspiration-title" 
                      name="title" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="请输入灵感标题" 
                      required
                      value={newInspirationFormData.title}
                      onChange={(e) => setNewInspirationFormData(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="inspiration-content" className="block text-sm font-medium text-text-primary mb-2">内容 *</label>
                    <textarea 
                      id="inspiration-content" 
                      name="content" 
                      rows={4} 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="请输入灵感内容" 
                      required
                      value={newInspirationFormData.content}
                      onChange={(e) => setNewInspirationFormData(prev => ({ ...prev, content: e.target.value }))}
                    ></textarea>
                  </div>
                  
                  <div>
                    <label htmlFor="inspiration-tags" className="block text-sm font-medium text-text-primary mb-2">标签</label>
                    <input 
                      type="text" 
                      id="inspiration-tags" 
                      name="tags" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="请输入标签，用逗号分隔"
                      value={newInspirationFormData.tags}
                      onChange={(e) => setNewInspirationFormData(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4">
                    <button 
                      type="button" 
                      className="px-4 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                      onClick={() => {
                        setIsNewInspirationModalVisible(false);
                        setNewInspirationFormData({
                          type: '',
                          title: '',
                          content: '',
                          tags: ''
                        });
                      }}
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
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

      {/* 编辑灵感模态框 */}
      {isEditInspirationModalVisible && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={handleModalOverlayClick}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-border-light">
                <h3 className="text-lg font-semibold text-text-primary">编辑灵感</h3>
              </div>
              <div className="p-6">
                <form onSubmit={handleEditInspirationSubmit} className="space-y-4">
                  <input type="hidden" name="id" value={editInspirationFormData.id} />
                  
                  <div>
                    <label htmlFor="edit-inspiration-type" className="block text-sm font-medium text-text-primary mb-2">灵感类型 *</label>
                    <select 
                      id="edit-inspiration-type" 
                      name="type" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      required
                      value={editInspirationFormData.type}
                      onChange={(e) => setEditInspirationFormData(prev => ({ ...prev, type: e.target.value }))}
                    >
                      <option value="">请选择类型</option>
                      <option value="text">文本</option>
                      <option value="image">图片</option>
                      <option value="link">链接</option>
                      <option value="voice">语音</option>
                      <option value="mindmap">思维导图</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="edit-inspiration-title" className="block text-sm font-medium text-text-primary mb-2">标题 *</label>
                    <input 
                      type="text" 
                      id="edit-inspiration-title" 
                      name="title" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="请输入灵感标题" 
                      required
                      value={editInspirationFormData.title}
                      onChange={(e) => setEditInspirationFormData(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="edit-inspiration-content" className="block text-sm font-medium text-text-primary mb-2">内容 *</label>
                    <textarea 
                      id="edit-inspiration-content" 
                      name="content" 
                      rows={4} 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="请输入灵感内容" 
                      required
                      value={editInspirationFormData.content}
                      onChange={(e) => setEditInspirationFormData(prev => ({ ...prev, content: e.target.value }))}
                    ></textarea>
                  </div>
                  
                  <div>
                    <label htmlFor="edit-inspiration-tags" className="block text-sm font-medium text-text-primary mb-2">标签</label>
                    <input 
                      type="text" 
                      id="edit-inspiration-tags" 
                      name="tags" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="请输入标签，用逗号分隔"
                      value={editInspirationFormData.tags}
                      onChange={(e) => setEditInspirationFormData(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4">
                    <button 
                      type="button" 
                      className="px-4 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                      onClick={() => setIsEditInspirationModalVisible(false)}
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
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

      {/* 转化灵感模态框 */}
      {isTransformInspirationModalVisible && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={handleModalOverlayClick}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
              <div className="p-6 border-b border-border-light">
                <h3 className="text-lg font-semibold text-text-primary">转化灵感</h3>
              </div>
              <div className="p-6">
                <form onSubmit={handleTransformInspirationSubmit} className="space-y-4">
                  <input type="hidden" name="id" value={transformInspirationFormData.id} />
                  
                  <div>
                    <label htmlFor="transform-target-type" className="block text-sm font-medium text-text-primary mb-2">转化类型 *</label>
                    <select 
                      id="transform-target-type" 
                      name="targetType" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                      required
                      value={transformInspirationFormData.targetType}
                      onChange={(e) => setTransformInspirationFormData(prev => ({ ...prev, targetType: e.target.value }))}
                    >
                      <option value="">请选择转化类型</option>
                      <option value="character">角色设定</option>
                      <option value="plot">情节点</option>
                      <option value="scene">场景描述</option>
                      <option value="world">世界观设定</option>
                      <option value="dialogue">对话内容</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="transform-target-project" className="block text-sm font-medium text-text-primary mb-2">目标项目</label>
                    <select 
                      id="transform-target-project" 
                      name="targetProject" 
                      className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      value={transformInspirationFormData.targetProject}
                      onChange={(e) => setTransformInspirationFormData(prev => ({ ...prev, targetProject: e.target.value }))}
                    >
                      <option value="">不指定项目</option>
                      <option value="proj-001">《星际迷航：新纪元》</option>
                      <option value="proj-002">《魔法学院编年史》</option>
                      <option value="proj-003">《赛博朋克2077：重生》</option>
                    </select>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4">
                    <button 
                      type="button" 
                      className="px-4 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                      onClick={() => setIsTransformInspirationModalVisible(false)}
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                    >
                      转化
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 灵感详情抽屉 */}
      {isInspirationDetailDrawerVisible && (
        <div className="fixed inset-0 z-50">
          <div className={styles.drawerOverlay} onClick={handleModalOverlayClick}></div>
          <div className="relative flex justify-end min-h-screen">
            <div className="bg-white rounded-l-xl shadow-xl w-full max-w-2xl max-h-full overflow-y-auto">
              <div className="p-6 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">灵感详情</h3>
                  <button 
                    className="p-1 text-text-secondary hover:text-text-primary transition-colors"
                    onClick={() => setIsInspirationDetailDrawerVisible(false)}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div>
                  {renderInspirationDetail()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 删除确认对话框 */}
      {isDeleteConfirmationModalVisible && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={handleModalOverlayClick}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-exclamation-triangle text-red-600 text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">确认删除</h3>
                <p className="text-text-secondary mb-6">确定要删除这个灵感吗？此操作无法撤销。</p>
                <div className="flex justify-center space-x-3">
                  <button 
                    className="px-4 py-2 border border-border-light rounded-lg hover:bg-bg-secondary transition-colors"
                    onClick={() => {
                      setIsDeleteConfirmationModalVisible(false);
                      setInspirationToDeleteId('');
                    }}
                  >
                    取消
                  </button>
                  <button 
                    className="px-4 py-2 bg-danger text-white rounded-lg hover:bg-red-700 transition-colors"
                    onClick={handleDeleteInspirationConfirm}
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

export default InspirationCollectionPage;

