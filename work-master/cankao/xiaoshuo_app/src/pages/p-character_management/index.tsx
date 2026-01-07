

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface Character {
  id: string;
  name: string;
  type: string;
  motivation: string;
  appearance: string;
  personality: string;
  background: string;
  relationships: Array<{ name: string; relation: string }>;
}

interface CharacterFormData {
  name: string;
  type: string;
  appearance: string;
  personality: string;
  background: string;
  motivation: string;
  relationships: string;
}

const CharacterManagement: React.FC = () => {
  const navigate = useNavigate();
  
  // 状态管理
  const [characters, setCharacters] = useState<Character[]>([
    {
      id: 'char1',
      name: '亚历克斯·陈',
      type: '主角',
      motivation: '为家人复仇，保护银河系的自由',
      appearance: '身材高大，眼神坚定，短发，穿着星际舰队制服，左臂有一道战斗伤疤。',
      personality: '勇敢、正直、有责任感，在压力下保持冷静，对朋友忠诚，对敌人毫不留情。',
      background: '出生于地球，毕业于星际舰队学院，曾在多个危险任务中表现出色，因家人被帝国杀害而加入反抗军。',
      relationships: [
        { name: '莉娜·沃克', relation: '恋人' },
        { name: '马库斯·约翰逊', relation: '朋友' },
        { name: '伊芙·罗斯托娃', relation: '敌人' }
      ]
    },
    {
      id: 'char2',
      name: '莉娜·沃克',
      type: '恋人',
      motivation: '寻找失散的家人，保护无辜者',
      appearance: '中等身材，金色长发，蓝色眼睛，穿着白色医生制服，脖子上戴着家族项链。',
      personality: '善良、聪明、有同情心，医术高超，在危急时刻表现出惊人的勇气。',
      background: '来自一个医学世家，在帝国入侵时与家人失散，成为星际舰队的首席医疗官。',
      relationships: [
        { name: '亚历克斯·陈', relation: '恋人' },
        { name: '马库斯·约翰逊', relation: '同事' }
      ]
    },
    {
      id: 'char3',
      name: '马库斯·约翰逊',
      type: '配角',
      motivation: '为了荣誉和正义而战',
      appearance: '健壮身材，光头，面部有部落纹身，穿着重型战斗装甲。',
      personality: '忠诚、幽默、勇敢，是团队中的战斗专家，对朋友非常保护。',
      background: '来自一个战士部落，曾是帝国军队的精英，后来发现帝国的真相而叛逃。',
      relationships: [
        { name: '亚历克斯·陈', relation: '朋友' },
        { name: '莉娜·沃克', relation: '同事' }
      ]
    },
    {
      id: 'char4',
      name: '伊芙·罗斯托娃',
      type: '反派',
      motivation: '征服银河系，建立新秩序',
      appearance: '高挑身材，黑色长发，红色眼睛，穿着华丽的帝国指挥官制服，戴着家族徽章。',
      personality: '冷酷、聪明、野心勃勃，为了达到目的不择手段，对权力有极强的渴望。',
      background: '帝国贵族出身，从小接受严格的军事训练，认为只有铁腕统治才能带来和平。',
      relationships: [
        { name: '亚历克斯·陈', relation: '敌人' },
        { name: '帝国皇帝', relation: '效忠' }
      ]
    },
    {
      id: 'char5',
      name: '老伊森',
      type: '导师',
      motivation: '指导新一代英雄，传承古老智慧',
      appearance: '白发苍苍，满脸皱纹，穿着朴素的长袍，手持一根光杖。',
      personality: '智慧、慈祥、有远见，经历过无数战争，是反抗军的精神领袖。',
      background: '活了几个世纪的古老种族成员，见证了银河系的兴衰，现在致力于培养新一代的领导者。',
      relationships: [
        { name: '亚历克斯·陈', relation: '导师' }
      ]
    },
    {
      id: 'char6',
      name: '艾米丽·陈',
      type: '配角',
      motivation: '寻找失踪的哥哥，证明自己的价值',
      appearance: '娇小身材，棕色短发，戴着眼镜，穿着科学家制服，总是带着各种设备。',
      personality: '聪明、好奇、有点内向，是个天才科学家，在关键时刻非常勇敢。',
      background: '亚历克斯的妹妹，在帝国入侵时与家人失散，后来成为一名杰出的星际物理学家。',
      relationships: [
        { name: '亚历克斯·陈', relation: '兄妹' }
      ]
    }
  ]);

  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>(characters);
  const [showCharacterModal, setShowCharacterModal] = useState(false);
  const [showCharacterDrawer, setShowCharacterDrawer] = useState(false);
  const [showRelationshipGraph, setShowRelationshipGraph] = useState(false);
  const [currentEditingCharacter, setCurrentEditingCharacter] = useState<Character | null>(null);
  const [characterSearchTerm, setCharacterSearchTerm] = useState('');
  const [characterTypeFilter, setCharacterTypeFilter] = useState('');
  const [characterFormData, setCharacterFormData] = useState<CharacterFormData>({
    name: '',
    type: '',
    appearance: '',
    personality: '',
    background: '',
    motivation: '',
    relationships: ''
  });

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 角色管理';
    return () => { document.title = originalTitle; };
  }, []);

  // 筛选角色
  useEffect(() => {
    const filtered = characters.filter(character => {
      const matchesSearch = character.name.toLowerCase().includes(characterSearchTerm.toLowerCase()) ||
                          character.motivation.toLowerCase().includes(characterSearchTerm.toLowerCase());
      const matchesType = !characterTypeFilter || character.type === characterTypeFilter;
      return matchesSearch && matchesType;
    });
    setFilteredCharacters(filtered);
  }, [characterSearchTerm, characterTypeFilter, characters]);

  // 获取角色类型颜色
  const getTypeColor = (type: string): string => {
    const colors: { [key: string]: string } = {
      '主角': 'bg-primary bg-opacity-10 text-primary',
      '反派': 'bg-danger bg-opacity-10 text-danger',
      '配角': 'bg-secondary bg-opacity-10 text-secondary',
      '恋人': 'bg-tertiary bg-opacity-10 text-tertiary',
      '导师': 'bg-warning bg-opacity-10 text-warning'
    };
    return colors[type] || 'bg-gray-100 text-gray-600';
  };

  // 获取节点颜色
  const getNodeColor = (type: string): string => {
    const colors: { [key: string]: string } = {
      '主角': '#6366f1',
      '反派': '#ef4444',
      '配角': '#8b5cf6',
      '恋人': '#06b6d4',
      '导师': '#f59e0b'
    };
    return colors[type] || '#9ca3af';
  };

  // 格式化关系为文本框格式
  const formatRelationshipsForTextarea = (relationships: Array<{ name: string; relation: string }>): string => {
    return relationships.map(rel => `${rel.name}: ${rel.relation}`).join('\n');
  };

  // 从文本框解析关系
  const parseRelationshipsFromTextarea = (text: string): Array<{ name: string; relation: string }> => {
    if (!text.trim()) return [];
    
    return text.split('\n')
      .filter(line => line.trim())
      .map(line => {
        const [name, relation] = line.split(':', 2);
        return { name: name?.trim() || '未知', relation: relation?.trim() || '未知' };
      });
  };

  // 打开角色模态框
  const openCharacterModal = (characterId: string | null = null) => {
    setCharacterFormData({
      name: '',
      type: '',
      appearance: '',
      personality: '',
      background: '',
      motivation: '',
      relationships: ''
    });

    if (characterId) {
      const character = characters.find(c => c.id === characterId);
      if (character) {
        setCurrentEditingCharacter(character);
        setCharacterFormData({
          name: character.name,
          type: character.type,
          appearance: character.appearance,
          personality: character.personality,
          background: character.background,
          motivation: character.motivation,
          relationships: formatRelationshipsForTextarea(character.relationships)
        });
      }
    } else {
      setCurrentEditingCharacter(null);
    }

    setShowCharacterModal(true);
  };

  // 关闭角色模态框
  const closeCharacterModal = () => {
    setShowCharacterModal(false);
    setCurrentEditingCharacter(null);
  };

  // 保存角色
  const saveCharacter = () => {
    const newCharacterData: Character = {
      id: currentEditingCharacter ? currentEditingCharacter.id : 'char' + (characters.length + 1),
      name: characterFormData.name,
      type: characterFormData.type,
      appearance: characterFormData.appearance,
      personality: characterFormData.personality,
      background: characterFormData.background,
      motivation: characterFormData.motivation,
      relationships: parseRelationshipsFromTextarea(characterFormData.relationships)
    };

    if (currentEditingCharacter) {
      setCharacters(prev => prev.map(c => c.id === currentEditingCharacter.id ? newCharacterData : c));
    } else {
      setCharacters(prev => [...prev, newCharacterData]);
    }

    closeCharacterModal();
    showNotification('角色保存成功！');
  };

  // 显示角色详情
  const showCharacterDetail = (characterId: string) => {
    const character = characters.find(c => c.id === characterId);
    if (character) {
      setCurrentEditingCharacter(character);
      setShowCharacterDrawer(true);
    }
  };

  // 关闭角色详情抽屉
  const closeCharacterDrawer = () => {
    setShowCharacterDrawer(false);
  };

  // 删除角色
  const deleteCharacter = (characterId: string) => {
    if (confirm('确定要删除这个角色吗？此操作不可撤销。')) {
      setCharacters(prev => prev.filter(c => c.id !== characterId));
      showNotification('角色删除成功！');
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

  // 渲染关系图谱
  const renderRelationshipGraph = () => {
    const nodePositions: { [key: string]: { x: number; y: number } } = {
      'char1': { x: 400, y: 100 },
      'char2': { x: 300, y: 200 },
      'char3': { x: 500, y: 200 },
      'char4': { x: 400, y: 300 },
      'char5': { x: 200, y: 150 },
      'char6': { x: 600, y: 150 }
    };

    const lines = characters.flatMap(character => 
      character.relationships.map(relation => {
        const targetCharacter = characters.find(c => c.name === relation.name);
        if (targetCharacter && nodePositions[character.id] && nodePositions[targetCharacter.id]) {
          return (
            <line
              key={`${character.id}-${targetCharacter.id}`}
              x1={nodePositions[character.id].x}
              y1={nodePositions[character.id].y}
              x2={nodePositions[targetCharacter.id].x}
              y2={nodePositions[targetCharacter.id].y}
              className={styles.relationshipLine}
            />
          );
        }
        return null;
      }).filter(Boolean)
    );

    const nodes = characters.map(character => {
      if (nodePositions[character.id]) {
        return (
          <g
            key={character.id}
            className={`${styles.characterNode} cursor-pointer`}
            transform={`translate(${nodePositions[character.id].x}, ${nodePositions[character.id].y})`}
            onClick={() => showCharacterDetail(character.id)}
          >
            <circle r="30" fill={getNodeColor(character.type)} />
            <text
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
            >
              {character.name.charAt(0)}
            </text>
          </g>
        );
      }
      return null;
    }).filter(Boolean);

    return (
      <svg className="w-full h-full" viewBox="0 0 800 400">
        {lines}
        {nodes}
      </svg>
    );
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
                  src="https://s.coze.cn/image/dfwrSG_MyU8/" 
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
                <li><Link to="/character-management" className={`${styles.navItem} ${styles.active} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}>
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
                <h1 className="text-2xl font-bold text-text-primary mb-2">角色管理</h1>
                <nav className="text-sm text-text-secondary">
                  <span>《星际迷航：新纪元》</span>
                  <i className="fas fa-chevron-right mx-2"></i>
                  <span>角色管理</span>
                </nav>
              </div>
              <button 
                onClick={() => openCharacterModal()}
                className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-plus"></i>
                <span>新建角色</span>
              </button>
            </div>
          </div>

          {/* 工具栏区域 */}
          <div className="mb-6 bg-white rounded-xl shadow-card p-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* 搜索框 */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="搜索角色名称..." 
                    value={characterSearchTerm}
                    onChange={(e) => setCharacterSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"></i>
                </div>
              </div>
              
              {/* 筛选条件 */}
              <div className="flex items-center space-x-4">
                <select 
                  value={characterTypeFilter}
                  onChange={(e) => setCharacterTypeFilter(e.target.value)}
                  className="border border-border-light rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">所有类型</option>
                  <option value="主角">主角</option>
                  <option value="反派">反派</option>
                  <option value="配角">配角</option>
                  <option value="恋人">恋人</option>
                  <option value="导师">导师</option>
                </select>
                
                <button 
                  onClick={() => setShowRelationshipGraph(true)}
                  className="bg-secondary hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-project-diagram"></i>
                  <span>查看关系图谱</span>
                </button>
              </div>
            </div>
          </div>

          {/* 角色列表 */}
          {!showRelationshipGraph && (
            <section className="mb-8">
              <div className="bg-white rounded-xl shadow-card overflow-hidden">
                {/* 表格头部 */}
                <div className="px-6 py-4 border-b border-border-light">
                  <h2 className="text-lg font-semibold text-text-primary">角色列表</h2>
                  <p className="text-sm text-text-secondary mt-1">共 <span>{filteredCharacters.length}</span> 个角色</p>
                </div>
                
                {/* 表格内容 */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-bg-secondary">
                      <tr>
                        <th className="text-left py-3 px-6 text-sm font-medium text-text-secondary uppercase tracking-wider">角色名称</th>
                        <th className="text-left py-3 px-6 text-sm font-medium text-text-secondary uppercase tracking-wider">类型</th>
                        <th className="text-left py-3 px-6 text-sm font-medium text-text-secondary uppercase tracking-wider">核心动机</th>
                        <th className="text-left py-3 px-6 text-sm font-medium text-text-secondary uppercase tracking-wider">操作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-border-light">
                      {filteredCharacters.map(character => (
                        <tr key={character.id} className={styles.tableRow}>
                          <td className="py-4 px-6">
                            <button 
                              onClick={() => showCharacterDetail(character.id)}
                              className="text-primary hover:text-secondary font-medium transition-colors"
                            >
                              {character.name}
                            </button>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`inline-block px-2 py-1 text-xs ${getTypeColor(character.type)} rounded-full`}>
                              {character.type}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-sm text-text-secondary max-w-xs truncate">
                            {character.motivation}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              <button 
                                onClick={() => openCharacterModal(character.id)}
                                className="text-primary hover:text-secondary transition-colors" 
                                title="编辑"
                              >
                                <i className="fas fa-edit"></i>
                              </button>
                              <button 
                                onClick={() => deleteCharacter(character.id)}
                                className="text-danger hover:text-red-600 transition-colors" 
                                title="删除"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* 角色关系图谱 */}
          {showRelationshipGraph && (
            <section className="mb-8">
              <div className="bg-white rounded-xl shadow-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-text-primary">角色关系图谱</h2>
                  <button 
                    onClick={() => setShowRelationshipGraph(false)}
                    className="text-primary hover:text-secondary transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-arrow-left"></i>
                    <span>返回列表</span>
                  </button>
                </div>
                
                {/* 关系图谱可视化区域 */}
                <div className="relative h-96 bg-bg-secondary rounded-lg overflow-hidden">
                  {renderRelationshipGraph()}
                </div>
                
                {/* 图例 */}
                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-text-secondary">主角</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-danger rounded-full"></div>
                    <span className="text-sm text-text-secondary">反派</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-secondary rounded-full"></div>
                    <span className="text-sm text-text-secondary">配角</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-tertiary rounded-full"></div>
                    <span className="text-sm text-text-secondary">恋人</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-sm text-text-secondary">导师</span>
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* 新建/编辑角色模态框 */}
      {showCharacterModal && (
        <div className="fixed inset-0 z-50">
          <div className={styles.modalBackdrop} onClick={closeCharacterModal}></div>
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl shadow-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* 模态框头部 */}
              <div className="px-6 py-4 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {currentEditingCharacter ? '编辑角色' : '新建角色'}
                  </h3>
                  <button 
                    onClick={closeCharacterModal}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              
              {/* 模态框内容 */}
              <div className="p-6">
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); saveCharacter(); }}>
                  {/* 基本信息 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-text-primary">基本信息</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="character-name" className="block text-sm font-medium text-text-secondary mb-2">角色名称 *</label>
                        <input 
                          type="text" 
                          id="character-name" 
                          value={characterFormData.name}
                          onChange={(e) => setCharacterFormData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                          required 
                        />
                      </div>
                      <div>
                        <label htmlFor="character-type" className="block text-sm font-medium text-text-secondary mb-2">角色类型 *</label>
                        <select 
                          id="character-type" 
                          value={characterFormData.type}
                          onChange={(e) => setCharacterFormData(prev => ({ ...prev, type: e.target.value }))}
                          className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                          required
                        >
                          <option value="">请选择类型</option>
                          <option value="主角">主角</option>
                          <option value="反派">反派</option>
                          <option value="配角">配角</option>
                          <option value="恋人">恋人</option>
                          <option value="导师">导师</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  {/* 外貌特征 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-text-primary">外貌特征</h4>
                    <div>
                      <label htmlFor="character-appearance" className="block text-sm font-medium text-text-secondary mb-2">详细描述</label>
                      <textarea 
                        id="character-appearance" 
                        rows={3}
                        value={characterFormData.appearance}
                        onChange={(e) => setCharacterFormData(prev => ({ ...prev, appearance: e.target.value }))}
                        className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                        placeholder="描述角色的外貌特征..."
                      ></textarea>
                    </div>
                  </div>
                  
                  {/* 性格特质 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-text-primary">性格特质</h4>
                    <div>
                      <label htmlFor="character-personality" className="block text-sm font-medium text-text-secondary mb-2">详细描述</label>
                      <textarea 
                        id="character-personality" 
                        rows={3}
                        value={characterFormData.personality}
                        onChange={(e) => setCharacterFormData(prev => ({ ...prev, personality: e.target.value }))}
                        className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                        placeholder="描述角色的性格特点..."
                      ></textarea>
                    </div>
                  </div>
                  
                  {/* 背景故事 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-text-primary">背景故事</h4>
                    <div>
                      <label htmlFor="character-background" className="block text-sm font-medium text-text-secondary mb-2">详细描述</label>
                      <textarea 
                        id="character-background" 
                        rows={4}
                        value={characterFormData.background}
                        onChange={(e) => setCharacterFormData(prev => ({ ...prev, background: e.target.value }))}
                        className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                        placeholder="描述角色的背景故事..."
                      ></textarea>
                    </div>
                  </div>
                  
                  {/* 核心动机 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-text-primary">核心动机</h4>
                    <div>
                      <label htmlFor="character-motivation" className="block text-sm font-medium text-text-secondary mb-2">详细描述</label>
                      <textarea 
                        id="character-motivation" 
                        rows={3}
                        value={characterFormData.motivation}
                        onChange={(e) => setCharacterFormData(prev => ({ ...prev, motivation: e.target.value }))}
                        className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                        placeholder="描述角色的核心动机和目标..."
                      ></textarea>
                    </div>
                  </div>
                  
                  {/* 人际关系 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-text-primary">人际关系</h4>
                    <div>
                      <label htmlFor="character-relationships" className="block text-sm font-medium text-text-secondary mb-2">与其他角色的关系</label>
                      <textarea 
                        id="character-relationships" 
                        rows={3}
                        value={characterFormData.relationships}
                        onChange={(e) => setCharacterFormData(prev => ({ ...prev, relationships: e.target.value }))}
                        className="w-full px-3 py-2 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                        placeholder="描述与其他角色的关系..."
                      ></textarea>
                    </div>
                  </div>
                </form>
              </div>
              
              {/* 模态框底部 */}
              <div className="px-6 py-4 border-t border-border-light bg-bg-secondary">
                <div className="flex items-center justify-end space-x-3">
                  <button 
                    onClick={closeCharacterModal}
                    className="px-4 py-2 border border-border-light rounded-lg text-text-secondary hover:bg-white transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    onClick={saveCharacter}
                    className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    保存
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 角色详情抽屉 */}
      {showCharacterDrawer && currentEditingCharacter && (
        <div className="fixed inset-y-0 right-0 z-50">
          <div className={styles.modalBackdrop} onClick={closeCharacterDrawer}></div>
          <div className="relative flex h-full max-w-md w-full">
            <div className="bg-white shadow-xl flex flex-col w-full">
              {/* 抽屉头部 */}
              <div className="px-6 py-4 border-b border-border-light">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">{currentEditingCharacter.name}</h3>
                  <button 
                    onClick={closeCharacterDrawer}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              
              {/* 抽屉内容 */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* 基本信息 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">基本信息</h4>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-text-secondary">角色名称:</span>
                      <p className="text-sm font-medium text-text-primary">{currentEditingCharacter.name}</p>
                    </div>
                    <div>
                      <span className="text-sm text-text-secondary">角色类型:</span>
                      <span className={`inline-block px-2 py-1 text-xs ${getTypeColor(currentEditingCharacter.type)} rounded-full`}>
                        {currentEditingCharacter.type}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* 外貌特征 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">外貌特征</h4>
                  <p className="text-sm text-text-secondary">{currentEditingCharacter.appearance}</p>
                </div>
                
                {/* 性格特质 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">性格特质</h4>
                  <p className="text-sm text-text-secondary">{currentEditingCharacter.personality}</p>
                </div>
                
                {/* 背景故事 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">背景故事</h4>
                  <p className="text-sm text-text-secondary">{currentEditingCharacter.background}</p>
                </div>
                
                {/* 核心动机 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">核心动机</h4>
                  <p className="text-sm text-text-secondary">{currentEditingCharacter.motivation}</p>
                </div>
                
                {/* 人际关系 */}
                <div>
                  <h4 className="font-medium text-text-primary mb-3">人际关系</h4>
                  <div className="space-y-2">
                    {currentEditingCharacter.relationships.map((rel, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">{rel.name}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{rel.relation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* 抽屉底部 */}
              <div className="px-6 py-4 border-t border-border-light">
                <button 
                  onClick={() => {
                    closeCharacterDrawer();
                    openCharacterModal(currentEditingCharacter.id);
                  }}
                  className="w-full bg-primary hover:bg-secondary text-white py-2 rounded-lg transition-colors"
                >
                  编辑角色
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CharacterManagement;

