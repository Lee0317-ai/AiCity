

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface NotificationState {
  message: string;
  type: 'success' | 'info';
  visible: boolean;
}

const ShareWorkPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeNavItem, setActiveNavItem] = useState<string>('nav-share');
  const [sharePermission, setSharePermission] = useState<string>('read');
  const [linkExpiry, setLinkExpiry] = useState<string>('7');
  const [shareLink, setShareLink] = useState<string>('');
  const [showShareLink, setShowShareLink] = useState<boolean>(false);
  const [notification, setNotification] = useState<NotificationState>({
    message: '',
    type: 'success',
    visible: false
  });

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 作品分享';
    return () => { document.title = originalTitle; };
  }, []);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type, visible: true });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleNavItemClick = (itemId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveNavItem(itemId);
  };

  const handleGenerateShareLink = () => {
    const generatedLink = `https://mojing.app/share/${Date.now()}?permission=${sharePermission}&expiry=${linkExpiry}`;
    setShareLink(generatedLink);
    setShowShareLink(true);
    showNotification('分享链接已生成');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      showNotification('链接已复制到剪贴板');
    } catch (err) {
      console.error('Failed to copy text: ', err);
      showNotification('复制失败，请手动复制', 'info');
    }
  };

  const handleExportFormat = (format: string) => {
    console.log(`需要调用第三方接口实现${format}导出功能`);
    showNotification(`正在导出${format}...`, 'info');
  };

  const handleSocialShare = (platform: string) => {
    if (platform === 'weibo') {
      const shareText = encodeURIComponent('我正在使用墨境创作小说《星际迷航：新纪元》，快来看看吧！');
      const shareUrl = encodeURIComponent('https://mojing.app/share/abc123def456');
      window.open(`https://service.weibo.com/share/share.php?url=${shareUrl}&title=${shareText}`, '_blank', 'width=600,height=400');
    } else if (platform === 'copy-link') {
      const shareLink = 'https://mojing.app/share/abc123def456';
      navigator.clipboard.writeText(shareLink).then(() => {
        showNotification('分享链接已复制到剪贴板');
      });
    } else {
      console.log(`需要调用第三方接口实现${platform}分享功能`);
      showNotification(`正在打开${platform}分享...`, 'info');
    }
  };

  const handleSwitchProject = () => {
    navigate('/project-management');
  };

  const handleNotificationClick = () => {
    showNotification('暂无新通知');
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
            <button 
              onClick={handleNotificationClick}
              className="relative p-2 text-text-secondary hover:text-primary transition-colors"
            >
              <i className="fas fa-bell text-lg"></i>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-danger rounded-full"></span>
            </button>
            
            {/* 用户头像和下拉菜单 */}
            <div className="relative">
              <button className="flex items-center space-x-2 p-1 rounded-lg hover:bg-bg-secondary transition-colors">
                <img 
                  src="https://s.coze.cn/image/RJKHgEAKc-U/" 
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
            {/* 项目切换区域 */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide">当前项目</h3>
                <button 
                  onClick={handleSwitchProject}
                  className="text-primary hover:text-secondary transition-colors"
                >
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
                <li>
                  <Link 
                    to="/idea-generation" 
                    onClick={(e) => handleNavItemClick('nav-idea', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-idea' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-lightbulb w-5 text-center mr-3"></i>
                    创意生成
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/character-management" 
                    onClick={(e) => handleNavItemClick('nav-character', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-character' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-users w-5 text-center mr-3"></i>
                    角色管理
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/plot-design" 
                    onClick={(e) => handleNavItemClick('nav-plot', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-plot' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-sitemap w-5 text-center mr-3"></i>
                    故事线设计
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/scene-planning" 
                    onClick={(e) => handleNavItemClick('nav-scene', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-scene' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-map-marked-alt w-5 text-center mr-3"></i>
                    场景规划
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/writing-editor" 
                    onClick={(e) => handleNavItemClick('nav-writing', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-writing' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-edit w-5 text-center mr-3"></i>
                    写作编辑器
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/review-optimization" 
                    onClick={(e) => handleNavItemClick('nav-review', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-review' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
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
                    onClick={(e) => handleNavItemClick('nav-goals', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-goals' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-target w-5 text-center mr-3"></i>
                    创作目标
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/collaboration-settings" 
                    onClick={(e) => handleNavItemClick('nav-collaboration', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-collaboration' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-users-cog w-5 text-center mr-3"></i>
                    协作设置
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/share-work" 
                    onClick={(e) => handleNavItemClick('nav-share', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-share' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-share-alt w-5 text-center mr-3"></i>
                    作品分享
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/copyright-protection" 
                    onClick={(e) => handleNavItemClick('nav-copyright', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-copyright' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">作品分享</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>作品分享</span>
                </nav>
              </div>
            </div>
          </div>

          {/* 链接分享区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">链接分享</h2>
            <div className={`${styles.shareCard} rounded-xl p-6 shadow-card`}>
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-link text-primary"></i>
                  </div>
                  <h3 className="font-medium text-text-primary">生成分享链接</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">生成可分享的链接，让他人可以在线阅读你的作品。</p>
              </div>
              
              {/* 权限设置 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-primary mb-2">访问权限</label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="permission" 
                      value="read" 
                      checked={sharePermission === 'read'}
                      onChange={(e) => setSharePermission(e.target.value)}
                      className="text-primary focus:ring-primary" 
                    />
                    <span className="text-sm text-text-secondary">只读权限</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="permission" 
                      value="comment" 
                      checked={sharePermission === 'comment'}
                      onChange={(e) => setSharePermission(e.target.value)}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-text-secondary">可评论</span>
                  </label>
                </div>
              </div>
              
              {/* 有效期设置 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-primary mb-2">链接有效期</label>
                <select 
                  value={linkExpiry}
                  onChange={(e) => setLinkExpiry(e.target.value)}
                  className="w-48 border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="7">7天</option>
                  <option value="30">30天</option>
                  <option value="90">90天</option>
                  <option value="365">1年</option>
                  <option value="0">永久有效</option>
                </select>
              </div>
              
              {/* 生成链接按钮 */}
              <button 
                onClick={handleGenerateShareLink}
                className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-lg transition-colors mb-4"
              >
                <i className="fas fa-magic mr-2"></i>
                生成分享链接
              </button>
              
              {/* 分享链接显示区域 */}
              {showShareLink && (
                <div>
                  <div className="flex items-center space-x-3">
                    <input 
                      type="text" 
                      value={shareLink}
                      readOnly 
                      className="flex-1 px-4 py-2 border border-border-light rounded-lg bg-gray-50 text-sm"
                    />
                    <button 
                      onClick={handleCopyLink}
                      className={`${styles.copyButton} bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-all duration-200`}
                    >
                      <i className="fas fa-copy"></i>
                    </button>
                  </div>
                  <p className="text-xs text-text-secondary mt-2">链接已复制到剪贴板</p>
                </div>
              )}
            </div>
          </section>

          {/* 导出分享区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">导出分享</h2>
            <div className={`${styles.shareCard} rounded-xl p-6 shadow-card`}>
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-8 h-8 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-download text-secondary"></i>
                  </div>
                  <h3 className="font-medium text-text-primary">导出为文件</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">将作品导出为多种格式，方便离线阅读和分享。</p>
              </div>
              
              {/* 导出格式选择 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Word格式 */}
                <button 
                  onClick={() => handleExportFormat('Word文档')}
                  className={`${styles.exportButton} flex items-center space-x-3 p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-file-word text-blue-600 text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary">Word文档</div>
                    <div className="text-sm text-text-secondary">.docx格式</div>
                  </div>
                </button>
                
                {/* PDF格式 */}
                <button 
                  onClick={() => handleExportFormat('PDF文档')}
                  className={`${styles.exportButton} flex items-center space-x-3 p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-file-pdf text-red-600 text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary">PDF文档</div>
                    <div className="text-sm text-text-secondary">.pdf格式</div>
                  </div>
                </button>
                
                {/* Markdown格式 */}
                <button 
                  onClick={() => handleExportFormat('Markdown文档')}
                  className={`${styles.exportButton} flex items-center space-x-3 p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <i className="fab fa-markdown text-gray-600 text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary">Markdown</div>
                    <div className="text-sm text-text-secondary">.md格式</div>
                  </div>
                </button>
                
                {/* EPUB格式 */}
                <button 
                  onClick={() => handleExportFormat('EPUB电子书')}
                  className={`${styles.exportButton} flex items-center space-x-3 p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="fas fa-book text-green-600 text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary">电子书格式</div>
                    <div className="text-sm text-text-secondary">.epub格式</div>
                  </div>
                </button>
                
                {/* TXT格式 */}
                <button 
                  onClick={() => handleExportFormat('纯文本文档')}
                  className={`${styles.exportButton} flex items-center space-x-3 p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                    <i className="fas fa-file-alt text-gray-600 text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary">纯文本</div>
                    <div className="text-sm text-text-secondary">.txt格式</div>
                  </div>
                </button>
                
                {/* 全部格式 */}
                <button 
                  onClick={() => handleExportFormat('所有格式')}
                  className={`${styles.exportButton} flex items-center space-x-3 p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <i className="fas fa-layer-group text-white text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary">全部格式</div>
                    <div className="text-sm text-text-secondary">打包下载</div>
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* 社交媒体分享区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">社交媒体分享</h2>
            <div className={`${styles.shareCard} rounded-xl p-6 shadow-card`}>
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-8 h-8 bg-tertiary bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-share-alt text-tertiary"></i>
                  </div>
                  <h3 className="font-medium text-text-primary">分享到社交媒体</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">一键分享到主流社交媒体平台，让更多人看到你的作品。</p>
              </div>
              
              {/* 社交媒体按钮 */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {/* 微信 */}
                <button 
                  onClick={() => handleSocialShare('微信')}
                  className={`${styles.socialButton} flex flex-col items-center p-4 border border-border-light rounded-lg hover:border-green-500 hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <i className="fab fa-weixin text-green-600 text-xl"></i>
                  </div>
                  <span className="text-xs text-text-secondary">微信</span>
                </button>
                
                {/* 微博 */}
                <button 
                  onClick={() => handleSocialShare('weibo')}
                  className={`${styles.socialButton} flex flex-col items-center p-4 border border-border-light rounded-lg hover:border-red-500 hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-2">
                    <i className="fab fa-weibo text-red-600 text-xl"></i>
                  </div>
                  <span className="text-xs text-text-secondary">微博</span>
                </button>
                
                {/* QQ */}
                <button 
                  onClick={() => handleSocialShare('QQ')}
                  className={`${styles.socialButton} flex flex-col items-center p-4 border border-border-light rounded-lg hover:border-blue-500 hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <i className="fab fa-qq text-blue-600 text-xl"></i>
                  </div>
                  <span className="text-xs text-text-secondary">QQ</span>
                </button>
                
                {/* 知乎 */}
                <button 
                  onClick={() => handleSocialShare('知乎')}
                  className={`${styles.socialButton} flex flex-col items-center p-4 border border-border-light rounded-lg hover:border-blue-600 hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <i className="fab fa-zhihu text-blue-600 text-xl"></i>
                  </div>
                  <span className="text-xs text-text-secondary">知乎</span>
                </button>
                
                {/* 豆瓣 */}
                <button 
                  onClick={() => handleSocialShare('豆瓣')}
                  className={`${styles.socialButton} flex flex-col items-center p-4 border border-border-light rounded-lg hover:border-green-600 hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <i className="fab fa-douban text-green-600 text-xl"></i>
                  </div>
                  <span className="text-xs text-text-secondary">豆瓣</span>
                </button>
                
                {/* 复制链接 */}
                <button 
                  onClick={() => handleSocialShare('copy-link')}
                  className={`${styles.socialButton} flex flex-col items-center p-4 border border-border-light rounded-lg hover:border-primary hover:shadow-card-hover transition-all duration-200`}
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                    <i className="fas fa-link text-gray-600 text-xl"></i>
                  </div>
                  <span className="text-xs text-text-secondary">复制链接</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 通知提示 */}
      {notification.visible && (
        <div className={`fixed top-20 right-6 ${notification.type === 'success' ? 'bg-success' : 'bg-info'} text-white px-4 py-2 rounded-lg shadow-lg z-50`}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default ShareWorkPage;

