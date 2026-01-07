

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface ModalContent {
  title: string;
  content: React.ReactNode;
}

const DataAnalyticsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeNavItem, setActiveNavItem] = useState<string>('analytics');
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [modalContent, setModalContent] = useState<ModalContent>({ title: '', content: null });
  const [trendPeriod, setTrendPeriod] = useState<string>('12');
  const [selectedProject, setSelectedProject] = useState<string>('project1');

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 写作数据分析';
    return () => { document.title = originalTitle; };
  }, []);

  const handleNavItemClick = (itemId: string) => {
    setActiveNavItem(itemId);
  };

  const handlePageNavigation = (path: string) => {
    navigate(path);
  };

  const showDataDetail = (title: string, content: React.ReactNode) => {
    setModalContent({ title, content });
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setModalContent({ title: '', content: null });
  };

  const handleChartBarClick = (month: string) => {
    showDataDetail('月度数据详情', (
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">月份</span>
          <span className="text-sm font-medium">{month}月</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">写作字数</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 10000) + 30000} 字</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">写作天数</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 10) + 20} 天</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">日均字数</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 1000) + 1500} 字/天</span>
        </div>
      </div>
    ));
  };

  const handleStatCardClick = (title: string, value: string) => {
    showDataDetail(title, (
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">当前值</span>
          <span className="text-sm font-medium">{value}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">变化趋势</span>
          <span className="text-sm font-medium text-success">+{Math.floor(Math.random() * 20) + 5}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">目标完成度</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 30) + 70}%</span>
        </div>
      </div>
    ));
  };

  const handleCharacterClick = (characterName: string) => {
    showDataDetail('角色详情', (
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">角色名称</span>
          <span className="text-sm font-medium">{characterName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">出场章节</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 10) + 15} 章</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">对话次数</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 200) + 300} 次</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-text-secondary">角色重要性</span>
          <span className="text-sm font-medium">{Math.floor(Math.random() * 40) + 60}%</span>
        </div>
      </div>
    ));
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

  const monthlyData = [
    { month: '1', height: '45%' },
    { month: '2', height: '60%' },
    { month: '3', height: '35%' },
    { month: '4', height: '75%' },
    { month: '5', height: '85%' },
    { month: '6', height: '90%' },
    { month: '7', height: '65%' },
    { month: '8', height: '70%' },
    { month: '9', height: '80%' },
    { month: '10', height: '95%' },
    { month: '11', height: '78%' },
    { month: '12', height: '88%' }
  ];

  const weeklyDistribution = [
    { day: '周一', percentage: '75%' },
    { day: '周二', percentage: '90%' },
    { day: '周三', percentage: '65%' },
    { day: '周四', percentage: '85%' },
    { day: '周五', percentage: '95%' },
    { day: '周六', percentage: '70%' },
    { day: '周日', percentage: '60%' }
  ];

  const timeAnalysis = [
    { period: '早晨 (6-12点)', percentage: '45%' },
    { period: '下午 (12-18点)', percentage: '30%' },
    { period: '晚上 (18-24点)', percentage: '85%' },
    { period: '深夜 (0-6点)', percentage: '20%' }
  ];

  const chapterData = [
    { chapter: '第1章', words: '3,450字', percentage: '69%' },
    { chapter: '第2章', words: '4,230字', percentage: '85%' },
    { chapter: '第3章', words: '2,890字', percentage: '58%' },
    { chapter: '第4章', words: '5,120字', percentage: '100%' },
    { chapter: '第5章', words: '3,870字', percentage: '76%' },
    { chapter: '第6章', words: '4,560字', percentage: '89%' }
  ];

  const characterData = [
    { name: '亚历克斯·陈', percentage: '85%', color: 'bg-primary' },
    { name: '莉娜·沃克', percentage: '72%', color: 'bg-secondary' },
    { name: '马库斯·约翰逊', percentage: '45%', color: 'bg-tertiary' },
    { name: '伊芙·罗斯托娃', percentage: '38%', color: 'bg-warning' }
  ];

  const sentimentData = [
    { chapter: '1', height: '70%', color: 'bg-success' },
    { chapter: '2', height: '45%', color: 'bg-warning' },
    { chapter: '3', height: '85%', color: 'bg-success' },
    { chapter: '4', height: '30%', color: 'bg-danger' },
    { chapter: '5', height: '60%', color: 'bg-success' },
    { chapter: '6', height: '55%', color: 'bg-warning' }
  ];

  const vocabFrequency = [
    { word: '的', count: '3,247次', percentage: '100%' },
    { word: '是', count: '2,435次', percentage: '75%' },
    { word: '了', count: '1,956次', percentage: '60%' },
    { word: '在', count: '1,467次', percentage: '45%' },
    { word: '有', count: '987次', percentage: '30%' }
  ];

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
                  src="https://s.coze.cn/image/0eXNQHkPxDg/" 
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
                  <Link 
                    to="/dashboard"
                    onClick={() => handleNavItemClick('dashboard')}
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${activeNavItem === 'dashboard' ? styles.navItemActive : ''}`}
                  >
                    <i className="fas fa-home w-5 text-center mr-3"></i>
                    工作台
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/inspiration-collection"
                    onClick={() => handleNavItemClick('inspiration')}
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${activeNavItem === 'inspiration' ? styles.navItemActive : ''}`}
                  >
                    <i className="fas fa-star w-5 text-center mr-3"></i>
                    灵感收集
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/data-analytics"
                    onClick={() => handleNavItemClick('analytics')}
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${activeNavItem === 'analytics' ? styles.navItemActive : ''}`}
                  >
                    <i className="fas fa-chart-bar w-5 text-center mr-3"></i>
                    数据分析
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/template-management"
                    onClick={() => handleNavItemClick('templates')}
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${activeNavItem === 'templates' ? styles.navItemActive : ''}`}
                  >
                    <i className="fas fa-layer-group w-5 text-center mr-3"></i>
                    模板管理
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/user-settings"
                    onClick={() => handleNavItemClick('settings')}
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${activeNavItem === 'settings' ? styles.navItemActive : ''}`}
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">写作数据分析</h1>
                <nav className="text-sm text-text-secondary">
                  <span>数据分析</span>
                </nav>
              </div>
            </div>
          </div>

          {/* 写作字数统计区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">写作字数统计</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 总字数趋势 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-text-primary">月度写作趋势</h3>
                  <select 
                    value={trendPeriod}
                    onChange={(e) => setTrendPeriod(e.target.value)}
                    className="text-sm border border-border-light rounded-lg px-3 py-1"
                  >
                    <option value="3">近3个月</option>
                    <option value="6">近6个月</option>
                    <option value="12">近12个月</option>
                  </select>
                </div>
                <div className="h-64 flex items-end justify-between space-x-3">
                  {monthlyData.map((data) => (
                    <div key={data.month} className="flex flex-col items-center space-y-2">
                      <div 
                        className={`w-8 bg-primary rounded-t cursor-pointer ${styles.chartBar}`}
                        style={{ height: data.height }}
                        onClick={() => handleChartBarClick(data.month)}
                      ></div>
                      <span className="text-xs text-text-secondary">{data.month}月</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 字数统计卡片 */}
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className={`bg-white rounded-xl p-6 shadow-card cursor-pointer ${styles.cardHover}`}
                  onClick={() => handleStatCardClick('总字数统计', '156,780')}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-file-alt text-primary text-xl"></i>
                    </div>
                    <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">+12%</span>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">156,780</div>
                  <div className="text-sm text-text-secondary">总字数</div>
                  <div className="mt-3 text-xs text-text-secondary">
                    较上月增长 16,420 字
                  </div>
                </div>

                <div 
                  className={`bg-white rounded-xl p-6 shadow-card cursor-pointer ${styles.cardHover}`}
                  onClick={() => handleStatCardClick('日均字数统计', '2,340')}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-calendar-day text-secondary text-xl"></i>
                    </div>
                    <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">+500</span>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">2,340</div>
                  <div className="text-sm text-text-secondary">日均字数</div>
                  <div className="mt-3 text-xs text-text-secondary">
                    本周平均 2,840 字/天
                  </div>
                </div>

                <div 
                  className={`bg-white rounded-xl p-6 shadow-card cursor-pointer ${styles.cardHover}`}
                  onClick={() => handleStatCardClick('本月字数统计', '45,670')}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-tertiary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-chart-line text-tertiary text-xl"></i>
                    </div>
                    <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">+8.5%</span>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">45,670</div>
                  <div className="text-sm text-text-secondary">本月字数</div>
                  <div className="mt-3 text-xs text-text-secondary">
                    目标: 50,000 字 (91.3%)
                  </div>
                </div>

                <div 
                  className={`bg-white rounded-xl p-6 shadow-card cursor-pointer ${styles.cardHover}`}
                  onClick={() => handleStatCardClick('连续创作统计', '12')}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-fire text-warning text-xl"></i>
                    </div>
                    <span className="text-xs text-success bg-success bg-opacity-10 px-2 py-1 rounded-full">连续</span>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">12</div>
                  <div className="text-sm text-text-secondary">连续创作天数</div>
                  <div className="mt-3 text-xs text-text-secondary">
                    最长记录: 28 天
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 写作频率分析区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">写作频率分析</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 周写作分布 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h3 className="font-medium text-text-primary mb-4">周写作分布</h3>
                <div className="space-y-4">
                  {weeklyDistribution.map((day, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">{day.day}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: day.percentage }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">{day.percentage}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 时段分析 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h3 className="font-medium text-text-primary mb-4">写作时段分析</h3>
                <div className="space-y-4">
                  {timeAnalysis.map((period, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">{period.period}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-secondary h-2 rounded-full" style={{ width: period.percentage }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">{period.percentage}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-bg-secondary rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="fas fa-lightbulb text-warning text-sm"></i>
                    <span className="text-sm font-medium text-text-primary">最佳写作时段</span>
                  </div>
                  <p className="text-sm text-text-secondary">晚上 19:00-22:00 是您的黄金写作时间，建议在此时段安排主要创作任务。</p>
                </div>
              </div>
            </div>
          </section>

          {/* 章节长度分布区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">章节长度分布</h2>
            <div className="bg-white rounded-xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-medium text-text-primary">各章节字数统计</h3>
                <select 
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="text-sm border border-border-light rounded-lg px-3 py-1"
                >
                  <option value="project1">《星际迷航：新纪元》</option>
                  <option value="project2">《魔法学院日记》</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {chapterData.map((chapter, index) => (
                  <div key={index} className="bg-bg-secondary rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">{chapter.chapter}</span>
                      <span className="text-xs text-text-secondary">{chapter.words}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-tertiary h-2 rounded-full" style={{ width: chapter.percentage }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-primary bg-opacity-5 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <i className="fas fa-chart-pie text-primary text-sm"></i>
                  <span className="text-sm font-medium text-text-primary">章节长度分析</span>
                </div>
                <p className="text-sm text-text-secondary">您的章节平均长度为 3,990 字，标准差为 780 字，章节长度较为稳定。建议保持当前节奏。</p>
              </div>
            </div>
          </section>

          {/* 角色出场次数统计区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">角色出场次数统计</h2>
            <div className="bg-white rounded-xl p-6 shadow-card">
              <h3 className="font-medium text-text-primary mb-4">主要角色活跃度</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {characterData.map((character, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${character.color}`}></div>
                        <span className="text-sm font-medium">{character.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-24 bg-gray-200 rounded-full h-2 cursor-pointer"
                          onClick={() => handleCharacterClick(character.name)}
                        >
                          <div className={`${character.color} h-2 rounded-full`} style={{ width: character.percentage }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">{character.percentage}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-bg-secondary rounded-lg p-4">
                  <h4 className="font-medium text-text-primary mb-3">角色平衡建议</h4>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    <li className="flex items-start space-x-2">
                      <i className="fas fa-check text-success mt-1 text-xs"></i>
                      <span>主角亚历克斯·陈的出场率适中，形象丰满</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="fas fa-check text-success mt-1 text-xs"></i>
                      <span>女主角莉娜·沃克的戏份分配合理</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="fas fa-exclamation-triangle text-warning mt-1 text-xs"></i>
                      <span>配角马库斯·约翰逊出场较少，建议增加戏份</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="fas fa-lightbulb text-primary mt-1 text-xs"></i>
                      <span>反派伊芙·罗斯托娃可在后续章节中增加出场</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 情感基调分析区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">情感基调分析</h2>
            <div className="bg-white rounded-xl p-6 shadow-card">
              <h3 className="font-medium text-text-primary mb-4">小说情感变化趋势</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 情感分布 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">整体情感分布</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">积极情感</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className={`${styles.sentimentPositive} h-2 rounded-full`} style={{ width: '62%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">62%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">中性情感</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className={`${styles.sentimentNeutral} h-2 rounded-full`} style={{ width: '28%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">28%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">消极情感</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className={`${styles.sentimentNegative} h-2 rounded-full`} style={{ width: '10%' }}></div>
                        </div>
                        <span className="text-xs text-text-secondary">10%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 情感变化图表 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">章节情感变化</h4>
                  <div className="h-32 flex items-end justify-between space-x-2">
                    {sentimentData.map((data, index) => (
                      <div key={index} className="flex flex-col items-center space-y-2">
                        <div className={`w-6 ${data.color} rounded-t`} style={{ height: data.height }}></div>
                        <span className="text-xs text-text-secondary">{data.chapter}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-center space-x-4 text-xs text-text-secondary">
                    <span className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-success rounded-full"></div>
                      <span>积极</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-warning rounded-full"></div>
                      <span>中性</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-danger rounded-full"></div>
                      <span>消极</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-success bg-opacity-5 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <i className="fas fa-heart text-success text-sm"></i>
                  <span className="text-sm font-medium text-text-primary">情感分析总结</span>
                </div>
                <p className="text-sm text-text-secondary">您的小说整体情感基调积极向上（62%），情感变化丰富，建议在后续章节中适当增加冲突和转折，使情感更加立体。</p>
              </div>
            </div>
          </section>

          {/* 词汇丰富度分析区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">词汇丰富度分析</h2>
            <div className="bg-white rounded-xl p-6 shadow-card">
              <h3 className="font-medium text-text-primary mb-4">写作词汇统计</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 词汇指标 */}
                <div className="space-y-4">
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">词汇总量</span>
                      <span className="text-lg font-bold text-primary">8,942</span>
                    </div>
                    <div className="text-xs text-text-secondary">
                      总字数: 156,780 | 平均每词出现: 17.5 次
                    </div>
                  </div>
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">词汇多样性指数</span>
                      <span className="text-lg font-bold text-secondary">0.78</span>
                    </div>
                    <div className="text-xs text-text-secondary">
                      优秀水平 (0.75-0.85)
                    </div>
                  </div>
                  <div className="bg-bg-secondary rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">平均句长</span>
                      <span className="text-lg font-bold text-tertiary">18.2</span>
                    </div>
                    <div className="text-xs text-text-secondary">
                      词/句 | 标准范围: 15-25
                    </div>
                  </div>
                </div>

                {/* 词汇使用频率 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">常用词汇频率</h4>
                  <div className="space-y-3">
                    {vocabFrequency.map((vocab, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-text-primary">{vocab.word}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div className={`${styles.vocabGradient} h-2 rounded-full`} style={{ width: vocab.percentage }}></div>
                          </div>
                          <span className="text-xs text-text-secondary">{vocab.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-primary bg-opacity-5 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <i className="fas fa-book text-primary text-sm"></i>
                  <span className="text-sm font-medium text-text-primary">词汇分析建议</span>
                </div>
                <p className="text-sm text-text-secondary">您的词汇丰富度良好，建议继续保持。可以尝试在对话中使用更多符合角色性格的特色词汇，进一步提升文本的生动性。</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 数据详情模态框 */}
      {isModalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={closeModal}>
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-96 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">{modalContent.title}</h3>
                  <button onClick={closeModal} className="text-text-secondary hover:text-text-primary">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="space-y-4">
                  {modalContent.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataAnalyticsPage;

