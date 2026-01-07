

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface GoalData {
  daily: {
    target: number;
    current: number;
  };
  weekly: {
    target: number;
    current: number;
  };
  monthly: {
    target: number;
    current: number;
  };
  total: {
    target: number;
    current: number;
  };
}

interface HistoryRecord {
  date: string;
  completed: number;
  target: number;
  rate: number;
  status: 'completed' | 'near' | 'failed';
}

const GoalTrackingPage: React.FC = () => {
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingGoalType, setEditingGoalType] = useState<'daily' | 'weekly' | 'monthly' | 'total'>('daily');
  const [goalValue, setGoalValue] = useState('');
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

  const [goalData, setGoalData] = useState<GoalData>({
    daily: { target: 2000, current: 1240 },
    weekly: { target: 2, current: 1 },
    monthly: { target: 15000, current: 12580 },
    total: { target: 80000, current: 42580 }
  });

  const [historyRecords] = useState<HistoryRecord[]>([
    { date: '2024年1月15日', completed: 2340, target: 2000, rate: 117, status: 'completed' },
    { date: '2024年1月14日', completed: 1890, target: 2000, rate: 95, status: 'near' },
    { date: '2024年1月13日', completed: 2150, target: 2000, rate: 108, status: 'completed' },
    { date: '2024年1月12日', completed: 1560, target: 2000, rate: 78, status: 'failed' },
    { date: '2024年1月11日', completed: 2480, target: 2000, rate: 124, status: 'completed' }
  ]);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 创作目标与进度';
    return () => { document.title = originalTitle; };
  }, []);

  const handleEditGoal = (goalType: 'daily' | 'weekly' | 'monthly' | 'total') => {
    setEditingGoalType(goalType);
    setGoalValue(goalData[goalType].target.toString());
    setIsModalVisible(true);
  };

  const handleAddGoal = () => {
    setEditingGoalType('daily');
    setGoalValue('');
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const handleModalBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsModalVisible(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newValue = parseInt(goalValue);
    if (!isNaN(newValue)) {
      setGoalData(prev => ({
        ...prev,
        [editingGoalType]: {
          ...prev[editingGoalType],
          target: newValue
        }
      }));
      showNotification('目标更新成功');
      setIsModalVisible(false);
    }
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
    console.log('打开用户菜单');
  };

  const handleSwitchProjectClick = () => {
    console.log('切换项目');
  };

  const getProgressPercentage = (current: number, target: number): number => {
    return Math.min((current / target) * 100, 100);
  };

  const getStatusLabel = (status: HistoryRecord['status']): string => {
    switch (status) {
      case 'completed': return '已完成';
      case 'near': return '接近完成';
      case 'failed': return '未完成';
      default: return '未知';
    }
  };

  const getStatusColor = (status: HistoryRecord['status']): string => {
    switch (status) {
      case 'completed': return 'bg-success bg-opacity-10 text-success';
      case 'near': return 'bg-warning bg-opacity-10 text-warning';
      case 'failed': return 'bg-danger bg-opacity-10 text-danger';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getProgressBarColor = (goalType: keyof GoalData): string => {
    switch (goalType) {
      case 'daily': return styles.progressBar;
      case 'weekly': return 'bg-secondary';
      case 'monthly': return 'bg-tertiary';
      case 'total': return 'bg-warning';
      default: return 'bg-gray-500';
    }
  };

  const getGoalTitle = (goalType: keyof GoalData): string => {
    switch (goalType) {
      case 'daily': return '每日字数目标';
      case 'weekly': return '每周章节目标';
      case 'monthly': return '月度进度目标';
      case 'total': return '总字数目标';
      default: return '未知目标';
    }
  };

  const getCurrentLabel = (goalType: keyof GoalData, current: number): string => {
    switch (goalType) {
      case 'daily': return `今日已完成: ${current.toLocaleString()}字`;
      case 'weekly': return `本周已完成: ${current}章`;
      case 'monthly': return `本月已完成: ${current.toLocaleString()}字`;
      case 'total': return `当前总字数: ${current.toLocaleString()}字`;
      default: return `已完成: ${current}`;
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
                value={globalSearchTerm}
                onChange={(e) => setGlobalSearchTerm(e.target.value)}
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
                  src="https://s.coze.cn/image/8Ei7if1WsUg/" 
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
                <button 
                  onClick={handleSwitchProjectClick}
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
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-lightbulb w-5 text-center mr-3"></i>
                    创意生成
                  </Link>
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
                <li>
                  <Link 
                    to="/goal-tracking" 
                    className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-target w-5 text-center mr-3"></i>
                    创作目标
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
                    className={`${styles.navItem} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">创作目标与进度</h1>
                <nav className="text-sm text-text-secondary">
                  <span>工作台</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>创作目标与进度</span>
                </nav>
              </div>
            </div>
          </div>

          {/* 目标设定区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary">目标设定</h2>
                <button 
                  onClick={handleAddGoal}
                  className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-plus"></i>
                  <span>添加目标</span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 每日字数目标 */}
                <div className="border border-border-light rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">每日字数目标</h3>
                    <button 
                      onClick={() => handleEditGoal('daily')}
                      className="text-primary hover:text-secondary text-sm"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-primary">{goalData.daily.target.toLocaleString()}</div>
                      <div className="text-sm text-text-secondary">{getCurrentLabel('daily', goalData.daily.current)}</div>
                    </div>
                    <div className="w-20">
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className={`${getProgressBarColor('daily')} h-2 rounded-full`} 
                          style={{ width: `${getProgressPercentage(goalData.daily.current, goalData.daily.target)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-text-secondary text-center">
                        {Math.round(getProgressPercentage(goalData.daily.current, goalData.daily.target))}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* 每周章节目标 */}
                <div className="border border-border-light rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">每周章节目标</h3>
                    <button 
                      onClick={() => handleEditGoal('weekly')}
                      className="text-primary hover:text-secondary text-sm"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-secondary">{goalData.weekly.target}</div>
                      <div className="text-sm text-text-secondary">{getCurrentLabel('weekly', goalData.weekly.current)}</div>
                    </div>
                    <div className="w-20">
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className={`${getProgressBarColor('weekly')} h-2 rounded-full`} 
                          style={{ width: `${getProgressPercentage(goalData.weekly.current, goalData.weekly.target)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-text-secondary text-center">
                        {Math.round(getProgressPercentage(goalData.weekly.current, goalData.weekly.target))}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* 月度进度目标 */}
                <div className="border border-border-light rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">月度进度目标</h3>
                    <button 
                      onClick={() => handleEditGoal('monthly')}
                      className="text-primary hover:text-secondary text-sm"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-tertiary">{goalData.monthly.target.toLocaleString()}</div>
                      <div className="text-sm text-text-secondary">{getCurrentLabel('monthly', goalData.monthly.current)}</div>
                    </div>
                    <div className="w-20">
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className={`${getProgressBarColor('monthly')} h-2 rounded-full`} 
                          style={{ width: `${getProgressPercentage(goalData.monthly.current, goalData.monthly.target)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-text-secondary text-center">
                        {Math.round(getProgressPercentage(goalData.monthly.current, goalData.monthly.target))}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* 总字数目标 */}
                <div className="border border-border-light rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">总字数目标</h3>
                    <button 
                      onClick={() => handleEditGoal('total')}
                      className="text-primary hover:text-secondary text-sm"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-warning">{goalData.total.target.toLocaleString()}</div>
                      <div className="text-sm text-text-secondary">{getCurrentLabel('total', goalData.total.current)}</div>
                    </div>
                    <div className="w-20">
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className={`${getProgressBarColor('total')} h-2 rounded-full`} 
                          style={{ width: `${getProgressPercentage(goalData.total.current, goalData.total.target)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-text-secondary text-center">
                        {Math.round(getProgressPercentage(goalData.total.current, goalData.total.target))}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 进度追踪区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">进度追踪</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 写作趋势图表 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h3 className="font-medium text-text-primary mb-4">近30天写作进度</h3>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {[
                    { day: '1日', height: '60%' },
                    { day: '5日', height: '80%' },
                    { day: '10日', height: '45%' },
                    { day: '15日', height: '90%' },
                    { day: '20日', height: '75%' },
                    { day: '25日', height: '55%' },
                    { day: '30日', height: '70%' }
                  ].map((bar, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2">
                      <div 
                        className={`w-6 bg-primary rounded-t ${styles.chartBar}`} 
                        style={{ height: bar.height }}
                      ></div>
                      <span className="text-xs text-text-secondary">{bar.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 目标完成情况 */}
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h3 className="font-medium text-text-primary mb-4">目标完成情况</h3>
                <div className="space-y-4">
                  {Object.entries(goalData).map(([key, data], index) => {
                    const goalType = key as keyof GoalData;
                    const colors = ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-warning'];
                    const percentages = [78, 65, 84, 53];
                    
                    return (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 ${colors[index]} rounded-full`}></div>
                          <span className="text-sm font-medium">{getGoalTitle(goalType)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`${colors[index]} h-2 rounded-full`} 
                              style={{ width: `${percentages[index]}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-text-secondary">{percentages[index]}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 历史记录区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">历史记录</h2>
            <div className="bg-white rounded-xl shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-bg-secondary">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">日期</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">完成字数</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">目标字数</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">完成率</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">状态</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-border-light">
                    {historyRecords.map((record, index) => (
                      <tr key={index} className="hover:bg-bg-secondary transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">{record.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">{record.completed.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{record.target.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`${record.status === 'completed' ? 'bg-success' : record.status === 'near' ? 'bg-warning' : 'bg-danger'} h-2 rounded-full`} 
                                style={{ width: `${Math.min(record.rate, 100)}%` }}
                              ></div>
                            </div>
                            <span className={`text-sm font-medium ${record.status === 'completed' ? 'text-success' : record.status === 'near' ? 'text-warning' : 'text-danger'}`}>
                              {record.rate}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.status)}`}>
                            {getStatusLabel(record.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 编辑目标模态框 */}
      {isModalVisible && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={handleModalBackgroundClick}
        >
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">编辑目标</h3>
                  <button 
                    onClick={handleCloseModal}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="goal-type" className="block text-sm font-medium text-text-primary mb-2">目标类型</label>
                    <select 
                      id="goal-type" 
                      name="goal-type" 
                      value={editingGoalType}
                      onChange={(e) => setEditingGoalType(e.target.value as 'daily' | 'weekly' | 'monthly' | 'total')}
                      className={`w-full px-3 py-2 border border-border-light rounded-lg ${styles.goalFormSelect}`}
                    >
                      <option value="daily">每日字数目标</option>
                      <option value="weekly">每周章节目标</option>
                      <option value="monthly">月度进度目标</option>
                      <option value="total">总字数目标</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="goal-value" className="block text-sm font-medium text-text-primary mb-2">目标值</label>
                    <input 
                      type="number" 
                      id="goal-value" 
                      name="goal-value" 
                      value={goalValue}
                      onChange={(e) => setGoalValue(e.target.value)}
                      className={`w-full px-3 py-2 border border-border-light rounded-lg ${styles.goalFormInput}`}
                      placeholder="请输入目标值"
                    />
                  </div>
                  <div className="flex space-x-3 pt-4">
                    <button 
                      type="button" 
                      onClick={handleCloseModal}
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
    </div>
  );
};

export default GoalTrackingPage;

