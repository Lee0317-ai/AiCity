

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface NotificationState {
  message: string;
  type: 'success' | 'info' | 'warning' | 'danger';
  visible: boolean;
}

const CopyrightProtectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [showTimestampModal, setShowTimestampModal] = useState(false);
  const [notification, setNotification] = useState<NotificationState>({
    message: '',
    type: 'info',
    visible: false
  });
  const [isCopying, setIsCopying] = useState(false);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '版权保护 - 墨境';
    return () => { document.title = originalTitle; };
  }, []);

  const showNotification = (message: string, type: 'success' | 'info' | 'warning' | 'danger' = 'info') => {
    setNotification({ message, type, visible: true });
    
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleViewTimestampDetails = () => {
    setShowTimestampModal(true);
  };

  const handleCloseTimestampModal = () => {
    setShowTimestampModal(false);
  };

  const handleDownloadProof = () => {
    console.log('需要调用第三方接口实现文件下载功能');
    showNotification('正在生成版权证明文件...', 'info');
    setTimeout(() => {
      showNotification('版权证明文件已下载完成', 'success');
    }, 2000);
  };

  const handleCopyStatement = async () => {
    const textarea = document.querySelector('#copyright-template') as HTMLTextAreaElement;
    if (!textarea) return;

    textarea.select();
    textarea.setSelectionRange(0, 99999);

    setIsCopying(true);

    try {
      await navigator.clipboard.writeText(textarea.value);
      showNotification('版权声明已复制到剪贴板', 'success');
    } catch (err) {
      try {
        document.execCommand('copy');
        showNotification('版权声明已复制到剪贴板', 'success');
      } catch (err2) {
        showNotification('复制失败，请手动复制', 'danger');
      }
    } finally {
      setTimeout(() => {
        setIsCopying(false);
      }, 2000);
    }
  };

  const handleCopyrightOfficeLink = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('跳转到中国版权保护中心官网');
    showNotification('正在打开中国版权保护中心官网...', 'info');
  };

  const handleDigitalCopyrightLink = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('跳转到数字版权登记平台');
    showNotification('正在打开数字版权登记平台...', 'info');
  };

  const handleNotificationClick = () => {
    showNotification('暂无新通知', 'info');
  };

  const handleUserMenuClick = () => {
    showNotification('用户菜单功能', 'info');
  };

  const handleSwitchProject = () => {
    navigate('/project-management');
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
              <button 
                onClick={handleUserMenuClick}
                className="flex items-center space-x-2 p-1 rounded-lg hover:bg-bg-secondary transition-colors"
              >
                <img 
                  src="https://s.coze.cn/image/LpLtUj0_oy4/" 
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
                <li><Link to="/goal-tracking" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-target w-5 text-center mr-3"></i>
                  创作目标
                </Link></li>
                <li><Link to="/collaboration-settings" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-users-cog w-5 text-center mr-3"></i>
                  协作设置
                </Link></li>
                <li><Link to="/share-work" className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-share-alt w-5 text-center mr-3"></i>
                  作品分享
                </Link></li>
                <li><Link to="/copyright-protection" className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-shield-alt w-5 text-center mr-3"></i>
                  版权保护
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">版权保护</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>版权保护</span>
                </nav>
              </div>
            </div>
          </div>

          {/* 创作时间戳证明区 */}
          <section className="mb-8">
            <div className={`${styles.copyrightCard} rounded-xl p-6 shadow-card`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-success bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-clock text-success text-xl"></i>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-text-primary">创作时间戳证明</h2>
                    <p className="text-sm text-text-secondary">自动记录作品的创建和修改时间</p>
                  </div>
                </div>
                <div className={`${styles.timestampBadge} text-white px-4 py-2 rounded-lg text-sm font-medium`}>
                  <i className="fas fa-check-circle mr-2"></i>
                  已认证
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <h3 className="text-sm font-medium text-text-primary mb-2">首次创建时间</h3>
                    <p className="text-lg font-semibold text-text-primary">2024年1月15日 10:30:25</p>
                    <p className="text-xs text-text-secondary mt-1">UTC+8</p>
                  </div>
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <h3 className="text-sm font-medium text-text-primary mb-2">最后修改时间</h3>
                    <p className="text-lg font-semibold text-text-primary">2024年2月20日 14:22:18</p>
                    <p className="text-xs text-text-secondary mt-1">UTC+8</p>
                  </div>
                </div>
                
                <div className="bg-bg-secondary rounded-lg p-4">
                  <h3 className="text-sm font-medium text-text-primary mb-2">区块链时间戳</h3>
                  <p className="text-sm text-text-secondary mb-3">
                    作品已通过区块链技术进行时间戳认证，确保创作时间的真实性和不可篡改性。
                  </p>
                  <div className="bg-white rounded-lg p-3 font-mono text-sm text-text-primary overflow-x-auto">
                    0x7a9f3d5c8e2b1a4f6e8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button 
                  onClick={handleViewTimestampDetails}
                  className="bg-white border border-border-light text-text-primary px-4 py-2 rounded-lg hover:bg-bg-secondary transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-eye"></i>
                  <span>查看详情</span>
                </button>
                <button 
                  onClick={handleDownloadProof}
                  className="bg-success hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-download"></i>
                  <span>下载证明</span>
                </button>
              </div>
            </div>
          </section>

          {/* 版权声明模板区 */}
          <section className="mb-8">
            <div className={`${styles.copyrightCard} rounded-xl p-6 shadow-card`}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-file-contract text-primary text-xl"></i>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">版权声明模板</h2>
                  <p className="text-sm text-text-secondary">标准的版权声明模板，可根据需要修改</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg border border-border-light p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-text-primary">标准版权声明</h3>
                  <button 
                    onClick={handleCopyStatement}
                    className={`${isCopying ? styles.copySuccess + ' hover:bg-green-600' : 'bg-primary hover:bg-secondary'} text-white px-3 py-1 rounded-lg text-sm flex items-center space-x-2 transition-colors`}
                  >
                    <i className={`fas ${isCopying ? 'fa-check' : 'fa-copy'}`}></i>
                    <span>{isCopying ? '已复制' : '复制'}</span>
                  </button>
                </div>
                <textarea 
                  id="copyright-template"
                  readOnly
                  className="w-full h-32 p-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-mono text-sm resize-none"
                >版权声明

《星际迷航：新纪元》
作者：张小明

版权所有 © 2024 张小明。保留所有权利。

本作品受版权法保护，未经作者明确书面同意，不得以任何形式复制、分发、修改或商业使用本作品的任何部分。

创作时间：2024年1月15日
最后更新：2024年2月20日

联系邮箱：zhangxiaoming@example.com</textarea>
              </div>
              
              <div className="bg-info bg-opacity-10 border border-info border-opacity-20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-info-circle text-info mt-1"></i>
                  <div>
                    <h4 className="text-sm font-medium text-info mb-1">使用说明</h4>
                    <ul className="text-sm text-text-secondary space-y-1">
                      <li>• 复制此声明到您的作品中</li>
                      <li>• 可根据需要修改联系方式和其他信息</li>
                      <li>• 建议在作品开头或结尾包含此声明</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 作品登记指引区 */}
          <section className="mb-8">
            <div className={`${styles.copyrightCard} rounded-xl p-6 shadow-card`}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-graduation-cap text-warning text-xl"></i>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">作品登记指引</h2>
                  <p className="text-sm text-text-secondary">了解版权登记流程和相关信息</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {/* 登记流程 */}
                <div>
                  <h3 className="text-md font-medium text-text-primary mb-4">版权登记流程</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">1</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-text-primary">准备材料</h4>
                        <p className="text-sm text-text-secondary mt-1">准备作品样本、身份证明、权利归属证明等材料</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">2</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-text-primary">在线申请</h4>
                        <p className="text-sm text-text-secondary mt-1">通过版权局官网或代理机构提交登记申请</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">3</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-text-primary">缴纳费用</h4>
                        <p className="text-sm text-text-secondary mt-1">根据作品类型缴纳相应的登记费用</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">4</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-text-primary">审核发证</h4>
                        <p className="text-sm text-text-secondary mt-1">版权局审核通过后颁发登记证书</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* 官方链接 */}
                <div>
                  <h3 className="text-md font-medium text-text-primary mb-4">官方登记平台</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a 
                      href="#" 
                      onClick={handleCopyrightOfficeLink}
                      className="bg-white border border-border-light rounded-lg p-4 hover:border-primary hover:shadow-md transition-all duration-300 flex items-center space-x-3 group"
                    >
                      <div className="w-10 h-10 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <i className="fas fa-globe text-lg"></i>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-text-primary">中国版权保护中心</h4>
                        <p className="text-xs text-text-secondary">官方版权登记平台</p>
                      </div>
                      <i className="fas fa-external-link-alt text-text-secondary group-hover:text-primary transition-colors"></i>
                    </a>
                    
                    <a 
                      href="#" 
                      onClick={handleDigitalCopyrightLink}
                      className="bg-white border border-border-light rounded-lg p-4 hover:border-primary hover:shadow-md transition-all duration-300 flex items-center space-x-3 group"
                    >
                      <div className="w-10 h-10 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                        <i className="fas fa-laptop text-lg"></i>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-text-primary">数字版权登记</h4>
                        <p className="text-xs text-text-secondary">在线快速登记服务</p>
                      </div>
                      <i className="fas fa-external-link-alt text-text-secondary group-hover:text-primary transition-colors"></i>
                    </a>
                  </div>
                </div>
                
                {/* 常见问题 */}
                <div>
                  <h3 className="text-md font-medium text-text-primary mb-4">常见问题</h3>
                  <div className="space-y-3">
                    <div className="bg-bg-secondary rounded-lg p-4">
                      <h4 className="text-sm font-medium text-text-primary mb-2">Q: 版权登记需要多长时间？</h4>
                      <p className="text-sm text-text-secondary">A: 一般情况下，版权登记审核周期为30-60个工作日，具体时间可能因作品类型和申请量有所不同。</p>
                    </div>
                    <div className="bg-bg-secondary rounded-lg p-4">
                      <h4 className="text-sm font-medium text-text-primary mb-2">Q: 登记费用是多少？</h4>
                      <p className="text-sm text-text-secondary">A: 文字作品登记费用通常在300-500元之间，具体费用请参考官方最新标准。</p>
                    </div>
                    <div className="bg-bg-secondary rounded-lg p-4">
                      <h4 className="text-sm font-medium text-text-primary mb-2">Q: 未登记的作品受版权保护吗？</h4>
                      <p className="text-sm text-text-secondary">A: 是的，作品自创作完成之日起自动获得版权保护，但登记可以提供更有力的权利证明。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 时间戳详情模态框 */}
      {showTimestampModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={handleCloseTimestampModal}
        >
          <div className="flex items-center justify-center min-h-screen p-4">
            <div 
              className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">时间戳详情</h3>
                <button 
                  onClick={handleCloseTimestampModal}
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <h4 className="text-sm font-medium text-text-secondary">项目名称</h4>
                    <p className="text-lg font-semibold text-text-primary">《星际迷航：新纪元》</p>
                  </div>
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <h4 className="text-sm font-medium text-text-secondary">作者</h4>
                    <p className="text-lg font-semibold text-text-primary">张小明</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <h4 className="text-sm font-medium text-text-secondary">首次创建时间</h4>
                    <p className="text-lg font-semibold text-text-primary">2024年1月15日 10:30:25</p>
                  </div>
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <h4 className="text-sm font-medium text-text-secondary">最后修改时间</h4>
                    <p className="text-lg font-semibold text-text-primary">2024年2月20日 14:22:18</p>
                  </div>
                </div>
                
                <div className="bg-bg-secondary rounded-lg p-4">
                  <h4 className="text-sm font-medium text-text-secondary">区块链时间戳</h4>
                  <div className="bg-white rounded-lg p-3 font-mono text-sm text-text-primary overflow-x-auto mt-2">
                    0x7a9f3d5c8e2b1a4f6e8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a
                  </div>
                </div>
                
                <div className="bg-bg-secondary rounded-lg p-4">
                  <h4 className="text-sm font-medium text-text-secondary">作品哈希值</h4>
                  <div className="bg-white rounded-lg p-3 font-mono text-sm text-text-primary overflow-x-auto mt-2">
                    sha256: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button 
                  onClick={handleCloseTimestampModal}
                  className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-lg transition-colors"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 通知组件 */}
      {notification.visible && (
        <div className={`${styles.notification} ${styles[`notification${notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}`]} ${styles.notificationShow}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default CopyrightProtectionPage;

