

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeNavItem, setActiveNavItem] = useState<string>('nav-idea');

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 工作台';
    return () => { document.title = originalTitle; };
  }, []);

  const handleNavItemClick = (itemId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveNavItem(itemId);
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

  const handleNotificationClick = () => {
    showNotification('暂无新通知');
  };

  const handleUserMenuClick = () => {
    showNotification('用户菜单功能');
  };

  const handleGlobalSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      showNotification('搜索功能');
    }
  };

  const handleTrendPeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    showNotification(`已切换到${e.target.value}视图`);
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
                onKeyPress={handleGlobalSearchKeyPress}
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
                  src="https://s.coze.cn/image/QQOdAQNPn-k/" 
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
                <Link 
                  to="/project-management"
                  className="text-primary hover:text-secondary transition-colors"
                >
                  <i className="fas fa-exchange-alt text-sm"></i>
                </Link>
              </div>
              <Link 
                to="/idea-generation?projectId=project1"
                className="bg-gradient-to-r from-primary to-secondary text-white p-3 rounded-lg cursor-pointer hover:opacity-90 transition-opacity block"
              >
                <h4 className="font-medium">《星际迷航：新纪元》</h4>
                <p className="text-xs opacity-90 mt-1">科幻小说</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs">进度: 65%</span>
                  <i className="fas fa-chevron-right text-xs"></i>
                </div>
              </Link>
            </div>
            
            {/* 项目内导航 */}
            <nav className="mb-6">
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">创作流程</h3>
              <ul className="space-y-1">
                <li>
                  <Link 
                    to="/idea-generation?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-idea', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-idea' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-lightbulb w-5 text-center mr-3"></i>
                    创意生成
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/character-management?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-character', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-character' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-users w-5 text-center mr-3"></i>
                    角色管理
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/plot-design?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-plot', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-plot' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-sitemap w-5 text-center mr-3"></i>
                    故事线设计
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/scene-planning?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-scene', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-scene' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-map-marked-alt w-5 text-center mr-3"></i>
                    场景规划
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/writing-editor?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-writing', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-writing' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-edit w-5 text-center mr-3"></i>
                    写作编辑器
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/review-optimization?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-review', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-review' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-spell-check w-5 text-center mr-3"></i>
                    审核优化
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/goal-tracking?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-goal', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-goal' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-target w-5 text-center mr-3"></i>
                    创作目标
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/collaboration-settings?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-collaboration', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-collaboration' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-users-cog w-5 text-center mr-3"></i>
                    协作设置
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/share-work?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-share', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-share' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-share-alt w-5 text-center mr-3"></i>
                    作品分享
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/copyright-protection?projectId=project1"
                    onClick={(e) => handleNavItemClick('nav-copyright', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-copyright' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-copyright w-5 text-center mr-3"></i>
                    版权保护
                  </Link>
                </li>
              </ul>
            </nav>
            
            {/* 全局功能 */}
            <nav>
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">全局功能</h3>
              <ul className="space-y-1">
                <li>
                  <Link 
                    to="/inspiration-collection"
                    onClick={(e) => handleNavItemClick('nav-inspiration', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-inspiration' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-star w-5 text-center mr-3"></i>
                    灵感收集
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/data-analytics"
                    onClick={(e) => handleNavItemClick('nav-analytics', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-analytics' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                    数据分析
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/template-management"
                    onClick={(e) => handleNavItemClick('nav-templates', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-templates' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                    模板管理
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/user-settings"
                    onClick={(e) => handleNavItemClick('nav-settings', e)}
                    className={`${styles.navItem} ${activeNavItem === 'nav-settings' ? styles.navItemActive : ''} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">欢迎回来，张小明</h1>
                <nav className="text-sm text-text-secondary">
                  <span>工作台</span>
                </nav>
              </div>
              <Link 
                to="/project-management"
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-plus"></i>
                <span>新建项目</span>
              </Link>
            </div>
          </div>

          {/* 项目概览区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">项目概览</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 总字数卡片 */}
              <Link 
                to="/data-analytics?projectId=project1"
                className={`${styles.statCard} rounded-xl p-6 ${styles.cardHover} transition-all duration-300 cursor-pointer block`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-file-alt text-primary text-xl"></i>
                  </div>
                  <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">+12%</span>
                </div>
                <div className="text-2xl font-bold text-text-primary mb-1">42,580</div>
                <div className="text-sm text-text-secondary">总字数</div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-text-secondary mb-1">
                    <span>目标: 80,000</span>
                    <span>53%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`${styles.progressBar} h-2 rounded-full`} style={{width: '53%'}}></div>
                  </div>
                </div>
              </Link>

              {/* 章节进度卡片 */}
              <Link 
                to="/data-analytics?projectId=project1"
                className={`${styles.statCard} rounded-xl p-6 ${styles.cardHover} transition-all duration-300 cursor-pointer block`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-book-open text-secondary text-xl"></i>
                  </div>
                  <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">+3</span>
                </div>
                <div className="text-2xl font-bold text-text-primary mb-1">15</div>
                <div className="text-sm text-text-secondary">已完成章节</div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-text-secondary mb-1">
                    <span>目标: 25</span>
                    <span>60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{width: '60%'}}></div>
                  </div>
                </div>
              </Link>

              {/* 创作天数卡片 */}
              <Link 
                to="/data-analytics?projectId=project1"
                className={`${styles.statCard} rounded-xl p-6 ${styles.cardHover} transition-all duration-300 cursor-pointer block`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-tertiary bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-calendar-check text-tertiary text-xl"></i>
                  </div>
                  <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">连续</span>
                </div>
                <div className="text-2xl font-bold text-text-primary mb-1">12</div>
                <div className="text-sm text-text-secondary">连续创作天数</div>
                <div className="mt-3">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-2 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-2 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-2 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-2 bg-tertiary rounded-full"></div>
                    </div>
                    <span className="text-xs text-text-secondary">本周活跃</span>
                  </div>
                </div>
              </Link>

              {/* 项目状态卡片 */}
              <Link 
                to="/goal-tracking?projectId=project1"
                className={`${styles.statCard} rounded-xl p-6 ${styles.cardHover} transition-all duration-300 cursor-pointer block`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-rocket text-warning text-xl"></i>
                  </div>
                  <span className="text-xs text-warning bg-warning bg-opacity-10 px-2 py-1 rounded-full">进行中</span>
                </div>
                <div className="text-2xl font-bold text-text-primary mb-1">65%</div>
                <div className="text-sm text-text-secondary">项目完成度</div>
                <div className="mt-3">
                  <div className="text-xs text-text-secondary mb-1">预计完成时间</div>
                  <div className="text-sm font-medium text-text-primary">2024年3月</div>
                </div>
              </Link>
            </div>
          </section>
          
          {/* 当前写作模块 */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">当前写作</h2>
              <Link 
                to="/writing-editor?projectId=project1&chapterId=chapter16"
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-pen"></i>
                <span>继续写作</span>
              </Link>
            </div>
            <Link 
              to="/writing-editor?projectId=project1&chapterId=chapter16"
              className="bg-white rounded-xl shadow-card p-6 cursor-pointer hover:shadow-card-hover transition-all duration-300 block"
            >
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-text-primary">第16章：星际迷航</h3>
                  <span className="text-xs text-text-secondary">上次编辑：今天 14:30</span>
                </div>
                <p className="text-sm text-text-secondary mb-4">亚历克斯和莉娜驾驶着飞船穿越小行星带，试图摆脱帝国舰队的追击。引擎的轰鸣声在船舱内回荡，每一次震动都让人心惊胆战...</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-primary bg-opacity-10 text-primary px-2 py-1 rounded-full">太空战斗</span>
                  <span className="text-xs bg-secondary bg-opacity-10 text-secondary px-2 py-1 rounded-full">飞船追逐</span>
                  <span className="text-xs bg-tertiary bg-opacity-10 text-tertiary px-2 py-1 rounded-full">亚历克斯·陈</span>
                  <span className="text-xs bg-warning bg-opacity-10 text-warning px-2 py-1 rounded-full">莉娜·沃克</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">本章字数：1,240</span>
                  <button className="text-primary hover:text-secondary">查看全文</button>
                </div>
              </div>
            </Link>
          </section>

          {/* 创作统计区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">创作统计</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 写作趋势图表 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-text-primary">近7天写作趋势</h3>
                  <select 
                    className="text-sm border border-border-light rounded-lg px-3 py-1"
                    onChange={handleTrendPeriodChange}
                  >
                    <option>7天</option>
                    <option>30天</option>
                    <option>90天</option>
                  </select>
                </div>
                <div className="h-48 flex items-end justify-between space-x-2">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '60%'}}></div>
                    <span className="text-xs text-text-secondary">周一</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '80%'}}></div>
                    <span className="text-xs text-text-secondary">周二</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '45%'}}></div>
                    <span className="text-xs text-text-secondary">周三</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '90%'}}></div>
                    <span className="text-xs text-text-secondary">周四</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '75%'}}></div>
                    <span className="text-xs text-text-secondary">周五</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '55%'}}></div>
                    <span className="text-xs text-text-secondary">周六</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 bg-primary rounded-t" style={{height: '70%'}}></div>
                    <span className="text-xs text-text-secondary">周日</span>
                  </div>
                </div>
              </div>

              {/* 角色活跃度统计 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h3 className="font-medium text-text-primary mb-4">角色活跃度</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium">亚历克斯·陈</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                      <span className="text-xs text-text-secondary">85%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-secondary rounded-full"></div>
                      <span className="text-sm font-medium">莉娜·沃克</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-secondary h-2 rounded-full" style={{width: '72%'}}></div>
                      </div>
                      <span className="text-xs text-text-secondary">72%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-tertiary rounded-full"></div>
                      <span className="text-sm font-medium">马库斯·约翰逊</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-tertiary h-2 rounded-full" style={{width: '45%'}}></div>
                      </div>
                      <span className="text-xs text-text-secondary">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-warning rounded-full"></div>
                      <span className="text-sm font-medium">伊芙·罗斯托娃</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-warning h-2 rounded-full" style={{width: '38%'}}></div>
                      </div>
                      <span className="text-xs text-text-secondary">38%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 最近操作区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">最近操作</h2>
            <div className="bg-white rounded-xl shadow-card">
              <div className="p-6">
                <div className="space-y-4">
                  <Link 
                    to="/writing-editor?projectId=project1&chapterId=chapter15"
                    className="flex items-center space-x-4 p-3 hover:bg-bg-secondary rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-edit text-primary"></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">完成了第15章的写作</p>
                      <p className="text-xs text-text-secondary">2小时前 · 新增2,340字</p>
                    </div>
                    <button className="text-primary hover:text-secondary text-sm">查看</button>
                  </Link>
                  
                  <Link 
                    to="/character-management?projectId=project1&characterId=character4"
                    className="flex items-center space-x-4 p-3 hover:bg-bg-secondary rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-user-plus text-secondary"></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">创建了新角色"伊芙·罗斯托娃"</p>
                      <p className="text-xs text-text-secondary">昨天 · 角色档案已完善</p>
                    </div>
                    <button className="text-primary hover:text-secondary text-sm">查看</button>
                  </Link>
                  
                  <Link 
                    to="/plot-design?projectId=project1"
                    className="flex items-center space-x-4 p-3 hover:bg-bg-secondary rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-tertiary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-sitemap text-tertiary"></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">更新了故事线第三幕的关键情节点</p>
                      <p className="text-xs text-text-secondary">2天前 · 添加了3个新情节点</p>
                    </div>
                    <button className="text-primary hover:text-secondary text-sm">查看</button>
                  </Link>
                  
                  <Link 
                    to="/goal-tracking?projectId=project1"
                    className="flex items-center space-x-4 p-3 hover:bg-bg-secondary rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-success bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-check-circle text-success"></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">完成了本周写作目标</p>
                      <p className="text-xs text-text-secondary">3天前 · 目标: 8,000字 / 完成: 9,240字</p>
                    </div>
                    <button className="text-primary hover:text-secondary text-sm">查看</button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 快速入口区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">快速入口</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 创意生成 */}
              <Link 
                to="/idea-generation?projectId=project1"
                className={`bg-white rounded-xl p-6 shadow-card ${styles.cardHover} transition-all duration-300 group block`}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <i className="fas fa-lightbulb text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">创意生成</h3>
                    <p className="text-sm text-text-secondary">AI助力灵感激发</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-4">通过AI对话流快速生成故事创意、主题和梗概，突破创作瓶颈。</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">上次使用: 2小时前</span>
                  <i className="fas fa-arrow-right text-primary group-hover:text-secondary transition-colors"></i>
                </div>
              </Link>

              {/* 角色管理 */}
              <Link 
                to="/character-management?projectId=project1"
                className={`bg-white rounded-xl p-6 shadow-card ${styles.cardHover} transition-all duration-300 group block`}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                    <i className="fas fa-users text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">角色管理</h3>
                    <p className="text-sm text-text-secondary">构建丰满角色档案</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-4">创建详细的角色档案，可视化角色关系，让你的角色更加立体生动。</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">上次使用: 昨天</span>
                  <i className="fas fa-arrow-right text-primary group-hover:text-secondary transition-colors"></i>
                </div>
              </Link>

              {/* 写作编辑器 */}
              <Link 
                to="/writing-editor?projectId=project1"
                className={`bg-white rounded-xl p-6 shadow-card ${styles.cardHover} transition-all duration-300 group block`}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary bg-opacity-10 rounded-lg flex items-center justify-center group-hover:from-primary group-hover:to-secondary group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                    <i className="fas fa-edit text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">写作编辑器</h3>
                    <p className="text-sm text-text-secondary">AI辅助写作</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-4">分屏写作体验，AI实时润色、情节建议，让写作更加流畅高效。</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">上次使用: 2小时前</span>
                  <i className="fas fa-arrow-right text-primary group-hover:text-secondary transition-colors"></i>
                </div>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

