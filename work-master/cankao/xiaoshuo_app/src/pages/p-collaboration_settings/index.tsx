

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './styles.module.css';

interface Collaborator {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'editor' | 'commenter';
  joinedAt: string;
  isCreator?: boolean;
}

interface InviteFormData {
  email: string;
  role: 'editor' | 'commenter' | 'admin';
  message: string;
}

interface EditPermissionData {
  memberId: string;
  name: string;
  email: string;
  avatar: string;
  currentRole: 'editor' | 'commenter' | 'admin';
}

const CollaborationSettings: React.FC = () => {
  // 模态框状态
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  // 表单数据状态
  const [inviteFormData, setInviteFormData] = useState<InviteFormData>({
    email: '',
    role: 'editor',
    message: ''
  });

  const [modalInviteFormData, setModalInviteFormData] = useState({
    email: '',
    role: 'editor'
  });

  const [editPermissionData, setEditPermissionData] = useState<EditPermissionData | null>(null);
  const [removeMemberData, setRemoveMemberData] = useState<{ id: string; name: string } | null>(null);

  // 协作者数据
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: 'member1',
      name: '张小明',
      email: 'zhangxiaoming@example.com',
      avatar: 'https://s.coze.cn/image/mRnX9P2b0dI/',
      role: 'admin',
      joinedAt: '2024-01-15 10:30',
      isCreator: true
    },
    {
      id: 'member2',
      name: '李小红',
      email: 'lixiaohong@example.com',
      avatar: 'https://s.coze.cn/image/7HFOf_WEB5k/',
      role: 'editor',
      joinedAt: '2024-01-20 14:15'
    },
    {
      id: 'member3',
      name: '王大伟',
      email: 'wangdawei@example.com',
      avatar: 'https://s.coze.cn/image/DUowiFO6nfc/',
      role: 'commenter',
      joinedAt: '2024-01-22 09:45'
    }
  ]);

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 协作设置';
    return () => { document.title = originalTitle; };
  }, []);

  // 处理邀请表单提交
  const handleInviteFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('发送邀请:', inviteFormData);
    showNotification('邀请已发送！');
    setInviteFormData({ email: '', role: 'editor', message: '' });
  };

  // 处理模态框邀请表单提交
  const handleModalInviteFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('发送邀请:', modalInviteFormData);
    setShowInviteModal(false);
    showNotification('邀请已发送！');
    setModalInviteFormData({ email: '', role: 'editor' });
  };

  // 处理权限编辑表单提交
  const handleEditPermissionFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editPermissionData) {
      console.log('保存权限更改:', { memberId: editPermissionData.memberId, role: editPermissionData.currentRole });
      setCollaborators(prev => prev.map(collab => 
        collab.id === editPermissionData.memberId 
          ? { ...collab, role: editPermissionData.currentRole }
          : collab
      ));
      setShowPermissionModal(false);
      showNotification('权限已更新！');
    }
  };

  // 处理成员移除确认
  const handleConfirmRemoveMember = () => {
    if (removeMemberData) {
      console.log('移除成员:', removeMemberData.id);
      setCollaborators(prev => prev.filter(collab => collab.id !== removeMemberData.id));
      setShowRemoveModal(false);
      showNotification('成员已移除！');
    }
  };

  // 加载成员数据用于编辑权限
  const loadMemberDataForEdit = (memberId: string) => {
    const member = collaborators.find(collab => collab.id === memberId);
    if (member) {
      setEditPermissionData({
        memberId: member.id,
        name: member.name,
        email: member.email,
        avatar: member.avatar,
        currentRole: member.role
      });
    }
  };

  // 加载成员数据用于移除确认
  const loadMemberDataForRemove = (memberId: string) => {
    const member = collaborators.find(collab => collab.id === memberId);
    if (member) {
      setRemoveMemberData({ id: member.id, name: member.name });
    }
  };

  // 显示通知
  const showNotification = (message: string) => {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-6 bg-success text-white px-4 py-2 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  // 获取角色显示信息
  const getRoleDisplay = (role: string) => {
    switch (role) {
      case 'admin':
        return { label: '管理员', className: 'bg-success bg-opacity-10 text-success' };
      case 'editor':
        return { label: '编辑', className: 'bg-info bg-opacity-10 text-info' };
      case 'commenter':
        return { label: '评论者', className: 'bg-warning bg-opacity-10 text-warning' };
      default:
        return { label: '未知', className: 'bg-gray-100 text-gray-600' };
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
                  src="https://s.coze.cn/image/iYaZmtGhwWY/" 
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
                <li><Link to="/collaboration-settings" className={`${styles.navItem} ${styles.active} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
                  <i className="fas fa-users-cog w-5 text-center mr-3"></i>
                  协作设置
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">协作设置</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <span className="mx-2">/</span>
                  <span>协作设置</span>
                </nav>
              </div>
            </div>
          </div>

          {/* 协作成员列表 */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">协作成员</h2>
              <button 
                onClick={() => setShowInviteModal(true)}
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-user-plus"></i>
                <span>邀请协作者</span>
              </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-bg-secondary">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">成员</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">角色</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">加入时间</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">操作</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-border-light">
                    {collaborators.map((collaborator) => (
                      <tr key={collaborator.id} className={`${styles.tableRow} transition-colors`}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img 
                              src={collaborator.avatar} 
                              alt={`${collaborator.name}头像`} 
                              className="w-10 h-10 rounded-full mr-3"
                            />
                            <div>
                              <div className="text-sm font-medium text-text-primary">{collaborator.name}</div>
                              <div className="text-sm text-text-secondary">{collaborator.email}</div>
                            </div>
                            {collaborator.isCreator && (
                              <span className="ml-3 px-2 py-1 text-xs bg-primary bg-opacity-10 text-primary rounded-full">创建者</span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 text-sm font-medium rounded-full ${getRoleDisplay(collaborator.role).className}`}>
                            {getRoleDisplay(collaborator.role).label}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                          {collaborator.joinedAt}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {collaborator.isCreator ? (
                            <span className="text-text-secondary">无法移除</span>
                          ) : (
                            <div className="flex items-center space-x-2">
                              <button 
                                onClick={() => {
                                  loadMemberDataForEdit(collaborator.id);
                                  setShowPermissionModal(true);
                                }}
                                className="text-primary hover:text-secondary transition-colors"
                              >
                                <i className="fas fa-edit"></i>
                              </button>
                              <button 
                                onClick={() => {
                                  loadMemberDataForRemove(collaborator.id);
                                  setShowRemoveModal(true);
                                }}
                                className="text-danger hover:text-red-700 transition-colors"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 邀请协作者区 */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">邀请协作者</h2>
            <div className="bg-white rounded-xl shadow-card p-6">
              <form onSubmit={handleInviteFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="invite-email" className="block text-sm font-medium text-text-primary mb-2">邮箱地址</label>
                    <input 
                      type="email" 
                      id="invite-email" 
                      value={inviteFormData.email}
                      onChange={(e) => setInviteFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="请输入协作者邮箱" 
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="invite-role" className="block text-sm font-medium text-text-primary mb-2">角色权限</label>
                    <select 
                      id="invite-role" 
                      value={inviteFormData.role}
                      onChange={(e) => setInviteFormData(prev => ({ ...prev, role: e.target.value as InviteFormData['role'] }))}
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="editor">编辑</option>
                      <option value="commenter">评论者</option>
                      <option value="admin">管理员</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="invite-message" className="block text-sm font-medium text-text-primary mb-2">邀请消息（可选）</label>
                  <textarea 
                    id="invite-message" 
                    rows={3}
                    value={inviteFormData.message}
                    onChange={(e) => setInviteFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="嗨，我想邀请你一起创作《星际迷航：新纪元》..." 
                    className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>
                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-paper-plane"></i>
                    <span>发送邀请</span>
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* 权限管理区 */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-4">权限说明</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 管理员权限 */}
              <div className={`${styles.permissionCard} rounded-xl p-6 transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-success bg-opacity-10 rounded-lg flex items-center justify-center mr-3">
                    <i className="fas fa-crown text-success text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">管理员</h3>
                    <p className="text-sm text-text-secondary">完全控制权</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">管理项目设置</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">邀请和管理协作者</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">编辑所有内容</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">删除项目</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">导出和分享作品</span>
                  </div>
                </div>
              </div>

              {/* 编辑权限 */}
              <div className={`${styles.permissionCard} rounded-xl p-6 transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-info bg-opacity-10 rounded-lg flex items-center justify-center mr-3">
                    <i className="fas fa-edit text-info text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">编辑</h3>
                    <p className="text-sm text-text-secondary">创作权限</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">编辑小说内容</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">创建角色和情节</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">添加评论和批注</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">查看项目统计</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-times text-danger mr-2"></i>
                    <span className="text-text-secondary">管理协作者</span>
                  </div>
                </div>
              </div>

              {/* 评论者权限 */}
              <div className={`${styles.permissionCard} rounded-xl p-6 transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center mr-3">
                    <i className="fas fa-comment text-warning text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">评论者</h3>
                    <p className="text-sm text-text-secondary">反馈权限</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">阅读所有内容</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">添加评论和批注</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-check text-success mr-2"></i>
                    <span className="text-text-secondary">查看项目统计</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-times text-danger mr-2"></i>
                    <span className="text-text-secondary">编辑小说内容</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <i className="fas fa-times text-danger mr-2"></i>
                    <span className="text-text-secondary">管理项目</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 邀请协作者模态框 */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={() => setShowInviteModal(false)}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className={`${styles.modalEnter} bg-white rounded-xl shadow-card max-w-md w-full`}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">邀请协作者</h3>
                  <button 
                    onClick={() => setShowInviteModal(false)}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <form onSubmit={handleModalInviteFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="modal-invite-email" className="block text-sm font-medium text-text-primary mb-2">邮箱地址</label>
                    <input 
                      type="email" 
                      id="modal-invite-email" 
                      value={modalInviteFormData.email}
                      onChange={(e) => setModalInviteFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="请输入协作者邮箱" 
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-invite-role" className="block text-sm font-medium text-text-primary mb-2">角色权限</label>
                    <select 
                      id="modal-invite-role" 
                      value={modalInviteFormData.role}
                      onChange={(e) => setModalInviteFormData(prev => ({ ...prev, role: e.target.value as 'editor' | 'commenter' | 'admin' }))}
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="editor">编辑</option>
                      <option value="commenter">评论者</option>
                      <option value="admin">管理员</option>
                    </select>
                  </div>
                  <div className="flex space-x-3">
                    <button 
                      type="button" 
                      onClick={() => setShowInviteModal(false)}
                      className="flex-1 px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      发送邀请
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 编辑权限模态框 */}
      {showPermissionModal && editPermissionData && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={() => setShowPermissionModal(false)}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className={`${styles.modalEnter} bg-white rounded-xl shadow-card max-w-md w-full`}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">编辑权限</h3>
                  <button 
                    onClick={() => setShowPermissionModal(false)}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <form onSubmit={handleEditPermissionFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">成员</label>
                    <div className="flex items-center p-3 bg-bg-secondary rounded-lg">
                      <img 
                        src={editPermissionData.avatar}
                        alt="成员头像" 
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <div className="text-sm font-medium text-text-primary">{editPermissionData.name}</div>
                        <div className="text-sm text-text-secondary">{editPermissionData.email}</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="edit-role" className="block text-sm font-medium text-text-primary mb-2">新角色权限</label>
                    <select 
                      id="edit-role" 
                      value={editPermissionData.currentRole}
                      onChange={(e) => setEditPermissionData(prev => prev ? { ...prev, currentRole: e.target.value as 'editor' | 'commenter' | 'admin' } : null)}
                      className="w-full px-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="editor">编辑</option>
                      <option value="commenter">评论者</option>
                      <option value="admin">管理员</option>
                    </select>
                  </div>
                  <div className="flex space-x-3">
                    <button 
                      type="button" 
                      onClick={() => setShowPermissionModal(false)}
                      className="flex-1 px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      保存更改
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 移除成员确认模态框 */}
      {showRemoveModal && removeMemberData && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalOverlay} onClick={() => setShowRemoveModal(false)}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className={`${styles.modalEnter} bg-white rounded-xl shadow-card max-w-md w-full`}>
              <div className="p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-danger bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-exclamation-triangle text-danger text-2xl"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">确认移除</h3>
                  <p className="text-text-secondary mb-6">
                    {'确定要从项目中移除 '}<span className="font-medium text-text-primary">{removeMemberData.name}</span>{' 吗？'}
                  </p>
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setShowRemoveModal(false)}
                      className="flex-1 px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-bg-secondary transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      onClick={handleConfirmRemoveMember}
                      className="flex-1 bg-danger hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      确认移除
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaborationSettings;

