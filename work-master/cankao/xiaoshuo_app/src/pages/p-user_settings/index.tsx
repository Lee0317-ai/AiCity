

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './styles.module.css';

interface NotificationState {
  message: string;
  type: 'success' | 'error';
  visible: boolean;
}

interface NotificationSettings {
  'email-daily-summary': boolean;
  'email-goal-reminder': boolean;
  'email-collaboration': boolean;
  'app-ai-suggestions': boolean;
  'app-review-completed': boolean;
  'app-system-updates': boolean;
  'push-mobile': boolean;
}

interface Device {
  id: string;
  name: string;
  browser: string;
  lastActive: string;
  isCurrent: boolean;
  icon: string;
  color: string;
}

const UserSettingsPage: React.FC = () => {
  // 表单状态
  const [nickname, setNickname] = useState('张小明');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatarSrc, setAvatarSrc] = useState('https://s.coze.cn/image/7BHXcgaUMYg/');
  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isNotificationSaving, setIsNotificationSaving] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState('2024年1月15日 14:30');

  // 通知设置状态
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    'email-daily-summary': true,
    'email-goal-reminder': true,
    'email-collaboration': true,
    'app-ai-suggestions': true,
    'app-review-completed': true,
    'app-system-updates': false,
    'push-mobile': false
  });

  // 设备列表状态
  const [devices, setDevices] = useState<Device[]>([
    {
      id: '1',
      name: 'Windows PC',
      browser: 'Chrome 120.0 · 最后活动：刚刚',
      lastActive: '刚刚',
      isCurrent: true,
      icon: 'fas fa-desktop',
      color: 'text-primary'
    },
    {
      id: '2',
      name: 'MacBook Pro',
      browser: 'Safari 17.0 · 最后活动：昨天',
      lastActive: '昨天',
      isCurrent: false,
      icon: 'fas fa-laptop',
      color: 'text-secondary'
    },
    {
      id: '3',
      name: 'iPad Pro',
      browser: 'Safari 17.0 · 最后活动：3天前',
      lastActive: '3天前',
      isCurrent: false,
      icon: 'fas fa-tablet-alt',
      color: 'text-tertiary'
    }
  ]);

  // 通知状态
  const [notification, setNotification] = useState<NotificationState>({
    message: '',
    type: 'success',
    visible: false
  });

  // Refs
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 用户设置';
    return () => {
      document.title = originalTitle;
    };
  }, []);

  // 显示通知
  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type, visible: true });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  // 头像上传处理
  const handleAvatarClick = () => {
    avatarInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setAvatarSrc(result);
        showNotification('头像已更新');
      };
      reader.readAsDataURL(file);
    }
  };

  // 个人资料表单提交
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证密码
    if (newPassword && newPassword !== confirmPassword) {
      showNotification('新密码和确认密码不匹配', 'error');
      return;
    }

    setIsProfileSaving(true);

    // 模拟保存过程
    setTimeout(() => {
      setIsProfileSaving(false);
      showNotification('个人资料已更新');
      
      // 重置密码字段
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }, 1500);
  };

  // 个人资料取消
  const handleProfileCancel = () => {
    setNickname('张小明');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showNotification('已取消修改');
  };

  // 通知设置表单提交
  const handleNotificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsNotificationSaving(true);

    // 模拟保存过程
    setTimeout(() => {
      setIsNotificationSaving(false);
      showNotification('通知设置已更新');
    }, 1000);
  };

  // 通知设置取消
  const handleNotificationCancel = () => {
    const defaultSettings: NotificationSettings = {
      'email-daily-summary': true,
      'email-goal-reminder': true,
      'email-collaboration': true,
      'app-ai-suggestions': true,
      'app-review-completed': true,
      'app-system-updates': false,
      'push-mobile': false
    };
    setNotificationSettings(defaultSettings);
    showNotification('已恢复默认设置');
  };

  // 手动同步
  const handleManualSync = () => {
    setIsSyncing(true);

    setTimeout(() => {
      setIsSyncing(false);
      showNotification('数据同步完成');
      
      // 更新同步时间
      const now = new Date();
      const timeString = now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      setLastSyncTime(timeString);
    }, 2000);
  };

  // 设备移除
  const handleDeviceRemove = (deviceId: string) => {
    const device = devices.find(d => d.id === deviceId);
    if (device && window.confirm(`确定要移除设备"${device.name}"吗？`)) {
      setDevices(prev => prev.filter(d => d.id !== deviceId));
      showNotification(`设备"${device.name}"已移除`);
    }
  };

  // 通知设置项渲染
  const renderNotificationSwitch = (
    id: keyof NotificationSettings,
    label: string,
    description: string
  ) => (
    <div key={id} className="flex items-center justify-between">
      <div>
        <label htmlFor={id} className="block text-sm font-medium text-text-primary">
          {label}
        </label>
        <p className="text-xs text-text-secondary">{description}</p>
      </div>
      <label className={styles.switch}>
        <input
          type="checkbox"
          id={id}
          checked={notificationSettings[id]}
          onChange={(e) =>
            setNotificationSettings(prev => ({
              ...prev,
              [id]: e.target.checked
            }))
          }
        />
        <span className={styles.slider}></span>
      </label>
    </div>
  );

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
                  src="https://s.coze.cn/image/RCKvKgpa_LQ/" 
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
                    className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">用户设置</h1>
                <nav className="text-sm text-text-secondary">
                  <span>用户设置</span>
                </nav>
              </div>
            </div>
          </div>

          {/* 个人资料管理区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-6">个人资料</h2>
              
              <form onSubmit={handleProfileSubmit} className="space-y-6">
                {/* 头像设置 */}
                <div className="flex items-center space-x-6">
                  <div className={styles.avatarUpload}>
                    <img 
                      src={avatarSrc}
                      alt="用户头像" 
                      className="w-20 h-20 rounded-full border-4 border-border-light"
                    />
                    <div className={styles.avatarOverlay} onClick={handleAvatarClick}>
                      <i className="fas fa-camera text-sm"></i>
                    </div>
                    <input 
                      type="file" 
                      ref={avatarInputRef}
                      accept="image/*" 
                      className="hidden"
                      onChange={handleAvatarChange}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-text-primary">张小明</h3>
                    <p className="text-sm text-text-secondary">zhangxiaoming@example.com</p>
                    <button 
                      type="button" 
                      onClick={handleAvatarClick}
                      className="mt-2 text-sm text-primary hover:text-secondary transition-colors"
                    >
                      <i className="fas fa-camera mr-1"></i>更换头像
                    </button>
                  </div>
                </div>

                {/* 基本信息 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nickname" className="block text-sm font-medium text-text-primary mb-2">昵称</label>
                    <input 
                      type="text" 
                      id="nickname" 
                      name="nickname" 
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      className={`w-full px-4 py-2 border border-border-light rounded-lg ${styles.formInputFocus}`}
                      placeholder="请输入昵称"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">邮箱</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value="zhangxiaoming@example.com" 
                      className={`w-full px-4 py-2 border border-border-light rounded-lg ${styles.formInputFocus}`}
                      placeholder="请输入邮箱地址"
                      readOnly
                    />
                    <p className="text-xs text-text-secondary mt-1">邮箱地址不可修改</p>
                  </div>
                </div>

                {/* 密码修改 */}
                <div className="border-t pt-6">
                  <h3 className="text-md font-medium text-text-primary mb-4">修改密码</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="current-password" className="block text-sm font-medium text-text-primary mb-2">当前密码</label>
                      <input 
                        type="password" 
                        id="current-password" 
                        name="current-password" 
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className={`w-full px-4 py-2 border border-border-light rounded-lg ${styles.formInputFocus}`}
                        placeholder="请输入当前密码"
                      />
                    </div>
                    <div>
                      <label htmlFor="new-password" className="block text-sm font-medium text-text-primary mb-2">新密码</label>
                      <input 
                        type="password" 
                        id="new-password" 
                        name="new-password" 
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={`w-full px-4 py-2 border border-border-light rounded-lg ${styles.formInputFocus}`}
                        placeholder="请输入新密码"
                      />
                    </div>
                    <div>
                      <label htmlFor="confirm-password" className="block text-sm font-medium text-text-primary mb-2">确认新密码</label>
                      <input 
                        type="password" 
                        id="confirm-password" 
                        name="confirm-password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`w-full px-4 py-2 border border-border-light rounded-lg ${styles.formInputFocus}`}
                        placeholder="请再次输入新密码"
                      />
                    </div>
                  </div>
                </div>

                {/* 保存按钮 */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <button 
                    type="button" 
                    onClick={handleProfileCancel}
                    className="px-6 py-2 border border-border-light text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    disabled={isProfileSaving}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                  >
                    {isProfileSaving ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>保存中...
                      </>
                    ) : (
                      '保存更改'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* 通知设置区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-6">通知设置</h2>
              
              <form onSubmit={handleNotificationSubmit} className="space-y-6">
                {/* 邮件通知 */}
                <div className="border-b pb-6">
                  <h3 className="text-md font-medium text-text-primary mb-4">邮件通知</h3>
                  <div className="space-y-4">
                    {renderNotificationSwitch(
                      'email-daily-summary',
                      '每日创作总结',
                      '每天发送创作进度和统计数据'
                    )}
                    {renderNotificationSwitch(
                      'email-goal-reminder',
                      '目标提醒',
                      '当接近或达到创作目标时通知'
                    )}
                    {renderNotificationSwitch(
                      'email-collaboration',
                      '协作通知',
                      '当有协作者修改或评论时通知'
                    )}
                  </div>
                </div>

                {/* 应用内通知 */}
                <div className="border-b pb-6">
                  <h3 className="text-md font-medium text-text-primary mb-4">应用内通知</h3>
                  <div className="space-y-4">
                    {renderNotificationSwitch(
                      'app-ai-suggestions',
                      'AI创作建议',
                      '当AI生成新的创作建议时通知'
                    )}
                    {renderNotificationSwitch(
                      'app-review-completed',
                      '审核完成',
                      '当作品审核完成时通知'
                    )}
                    {renderNotificationSwitch(
                      'app-system-updates',
                      '系统更新',
                      '当系统有新功能或更新时通知'
                    )}
                  </div>
                </div>

                {/* 推送通知 */}
                <div>
                  <h3 className="text-md font-medium text-text-primary mb-4">推送通知</h3>
                  <div className="space-y-4">
                    {renderNotificationSwitch(
                      'push-mobile',
                      '移动端推送',
                      '在移动设备上接收重要通知'
                    )}
                  </div>
                </div>

                {/* 保存按钮 */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <button 
                    type="button" 
                    onClick={handleNotificationCancel}
                    className="px-6 py-2 border border-border-light text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    disabled={isNotificationSaving}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                  >
                    {isNotificationSaving ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>保存中...
                      </>
                    ) : (
                      '保存设置'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* 多设备同步状态区 */}
          <section className="mb-8">
            <div className="bg-white rounded-xl shadow-card p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-6">多设备同步</h2>
              
              <div className="space-y-6">
                {/* 同步状态 */}
                <div className="flex items-center justify-between p-4 bg-success bg-opacity-5 border border-success border-opacity-20 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-success bg-opacity-10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-sync-alt text-success text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-medium text-text-primary">同步状态</h3>
                      <p className="text-sm text-text-secondary">您的数据已在所有设备上同步</p>
                      <p className="text-xs text-text-secondary mt-1">{`最后同步时间：${lastSyncTime}`}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-success bg-opacity-10 text-success text-sm rounded-full">
                    <i className="fas fa-check mr-1"></i>已同步
                  </span>
                </div>

                {/* 同步设备列表 */}
                <div>
                  <h3 className="text-md font-medium text-text-primary mb-4">已连接设备</h3>
                  <div className="space-y-3">
                    {devices.map((device) => (
                      <div key={device.id} className="flex items-center justify-between p-3 bg-bg-secondary rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 ${device.color.replace('text-', 'bg-')} bg-opacity-10 rounded-lg flex items-center justify-center`}>
                            <i className={`${device.icon} ${device.color}`}></i>
                          </div>
                          <div>
                            <p className="font-medium text-text-primary">{device.name}</p>
                            <p className="text-xs text-text-secondary">{device.browser}</p>
                          </div>
                        </div>
                        {device.isCurrent ? (
                          <span className="text-xs text-success">当前设备</span>
                        ) : (
                          <button 
                            onClick={() => handleDeviceRemove(device.id)}
                            className="text-text-secondary hover:text-danger text-sm"
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 同步操作 */}
                <div className="border-t pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-md font-medium text-text-primary">手动同步</h3>
                      <p className="text-sm text-text-secondary">立即同步所有设备的数据</p>
                    </div>
                    <button 
                      onClick={handleManualSync}
                      disabled={isSyncing}
                      className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors flex items-center space-x-2"
                    >
                      {isSyncing ? (
                        <>
                          <i className="fas fa-sync-alt fa-spin"></i>
                          <span>同步中...</span>
                        </>
                      ) : (
                        <>
                          <i className="fas fa-sync-alt"></i>
                          <span>立即同步</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 通知组件 */}
      {notification.visible && (
        <div className={`${styles.notification} ${notification.type === 'error' ? styles.notificationError : styles.notificationSuccess}`}>
          <i className={notification.type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle'}></i>
          <span>{notification.message}</span>
        </div>
      )}
    </div>
  );
};

export default UserSettingsPage;

