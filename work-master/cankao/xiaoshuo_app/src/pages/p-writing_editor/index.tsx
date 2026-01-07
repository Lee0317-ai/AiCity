

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface SceneData {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'draft' | 'not-started';
  description: string;
  wordCount: number;
  tags: Array<{ text: string; color: string }>;
  content: string;
}

interface AISuggestion {
  id: string;
  type: 'polish' | 'plot' | 'detail';
  title: string;
  description: string;
  isAccepted: boolean;
}

const WritingEditor: React.FC = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScenePanelCollapsed, setIsScenePanelCollapsed] = useState(false);
  const [isAIAssistantPanelVisible, setIsAIAssistantPanelVisible] = useState(false);
  const [activeSceneId, setActiveSceneId] = useState('scene-2');
  const [sceneSearchTerm, setSceneSearchTerm] = useState('');
  const [writingStyle, setWritingStyle] = useState('默认风格');
  const [aiSuggestionTypes, setAiSuggestionTypes] = useState({
    polish: true,
    plot: true,
    detail: false,
    dialogue: false
  });
  const [editorContent, setEditorContent] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [lastSavedTime, setLastSavedTime] = useState('刚刚');
  const [notifications, setNotifications] = useState<Array<{ id: number; message: string }>>([]);
  
  const editorRef = useRef<HTMLDivElement>(null);
  const autoSaveTimerRef = useRef<number | null>(null);
  const notificationIdRef = useRef(0);

  // 场景数据
  const scenesData: SceneData[] = [
    {
      id: 'scene-1',
      title: '第1章：起航',
      status: 'completed',
      description: '亚历克斯第一次登上星际飞船的激动心情',
      wordCount: 1240,
      tags: [
        { text: '亚历克斯', color: 'bg-primary bg-opacity-10 text-primary' },
        { text: '飞船', color: 'bg-secondary bg-opacity-10 text-secondary' }
      ],
      content: '亚历克斯第一次登上星际飞船的激动心情...'
    },
    {
      id: 'scene-2',
      title: '第2章：遭遇',
      status: 'in-progress',
      description: '与莉娜的第一次相遇，充满了误会与火花',
      wordCount: 890,
      tags: [
        { text: '亚历克斯', color: 'bg-primary bg-opacity-10 text-primary' },
        { text: '莉娜', color: 'bg-secondary bg-opacity-10 text-secondary' }
      ],
      content: `亚历克斯站在飞船的观景窗前，凝视着窗外浩瀚的星空。无数星辰如同钻石般镶嵌在黑色的天鹅绒上，闪烁着神秘的光芒。这是他第一次真正意义上的星际航行，内心充满了激动与不安。

"新来的，你在这里做什么？"一个清脆而略带不耐烦的声音从身后传来。

亚历克斯猛地转过身，看到一个穿着深蓝色制服的年轻女性站在门口。她有着一头利落的短发，眼神锐利而坚定，嘴角带着一丝不易察觉的微笑。

"我...我是亚历克斯·陈，新来的导航员。"他有些紧张地回答，下意识地整理了一下自己的制服。

"莉娜·沃克，首席工程师。\"她伸出手，\"欢迎来到探索者号，不过下次记得准时参加简报。"

亚历克斯握住她的手，感受到她手掌的温暖和力量。"抱歉，我只是太兴奋了，忍不住想看看外面的星空。"

莉娜的表情柔和了一些，她走到观景窗前，和亚历克斯并肩而立。"我理解，第一次看到这样的景象确实会让人震撼。但记住，在太空中，美丽往往伴随着危险。"

亚历克斯点点头，心中对这位首席工程师产生了一丝敬佩。他知道，这次航行将会是一段充满挑战的旅程。`
    },
    {
      id: 'scene-3',
      title: '第3章：任务简报',
      status: 'draft',
      description: '马库斯向船员们介绍这次危险的任务',
      wordCount: 320,
      tags: [
        { text: '马库斯', color: 'bg-primary bg-opacity-10 text-primary' },
        { text: '任务', color: 'bg-tertiary bg-opacity-10 text-tertiary' }
      ],
      content: '马库斯向船员们介绍这次危险的任务...'
    },
    {
      id: 'scene-4',
      title: '第4章：危机四伏',
      status: 'not-started',
      description: '飞船遭遇意外，船员们面临严峻考验',
      wordCount: 0,
      tags: [
        { text: '危机', color: 'bg-warning bg-opacity-10 text-warning' },
        { text: '动作', color: 'bg-danger bg-opacity-10 text-danger' }
      ],
      content: ''
    },
    {
      id: 'scene-5',
      title: '第5章：真相',
      status: 'not-started',
      description: '伊芙揭示了隐藏的秘密，改变了一切',
      wordCount: 0,
      tags: [
        { text: '伊芙', color: 'bg-warning bg-opacity-10 text-warning' },
        { text: '秘密', color: 'bg-info bg-opacity-10 text-info' }
      ],
      content: ''
    }
  ];

  // AI建议数据
  const aiSuggestions: AISuggestion[] = [
    {
      id: 'ai-1',
      type: 'polish',
      title: '润色建议',
      description: '将"无数星辰如同钻石般镶嵌在黑色的天鹅绒上"修改为"无数星辰如同钻石般镶嵌在深邃的宇宙画布上"，更具文学性。',
      isAccepted: false
    },
    {
      id: 'ai-2',
      type: 'plot',
      title: '情节建议',
      description: '可以在莉娜和亚历克斯的对话中加入更多关于飞船技术的讨论，展现莉娜的专业能力。',
      isAccepted: false
    },
    {
      id: 'ai-3',
      type: 'detail',
      title: '细节补充',
      description: '建议增加对飞船内部环境的描写，如控制面板的灯光、引擎的轻微震动等，增强场景真实感。',
      isAccepted: false
    }
  ];

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '墨境 - 写作编辑器';
    return () => {
      document.title = originalTitle;
    };
  }, []);

  // 初始化编辑器内容
  useEffect(() => {
    const activeScene = scenesData.find(scene => scene.id === activeSceneId);
    if (activeScene) {
      setEditorContent(activeScene.content);
      setWordCount(activeScene.wordCount);
    }
  }, [activeSceneId]);

  // 处理编辑器内容变化
  useEffect(() => {
    if (editorRef.current) {
      const text = editorRef.current.textContent || '';
      const count = text.trim().split(/\s+/).length;
      setWordCount(count);
      
      // 自动保存
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
      autoSaveTimerRef.current = window.setTimeout(() => {
        setLastSavedTime('刚刚');
        console.log('自动保存');
      }, 3000);
    }

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [editorContent]);

  // 处理导航
  const handleNavigation = (path: string) => {
    navigate(path);
  };

  // 处理场景切换
  const handleSceneSwitch = (sceneId: string) => {
    setActiveSceneId(sceneId);
  };

  // 处理编辑器命令
  const handleEditorCommand = (command: string) => {
    document.execCommand(command, false, null);
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  // 处理AI功能
  const handleAIFunction = (action: string) => {
    const messages = {
      polish: 'AI正在润色选中的文本...',
      plot: 'AI正在分析情节并提供建议...',
      detail: 'AI正在为当前场景添加细节描写...',
      dialogue: 'AI正在生成符合角色性格的对话...'
    };

    showNotification(messages[action as keyof typeof messages] || 'AI功能已触发');
  };

  // 处理AI建议采纳
  const handleAcceptAISuggestion = (suggestionId: string) => {
    // 这里可以实现采纳建议的逻辑
    showNotification('已采纳AI建议');
  };

  // 保存文档
  const handleSave = () => {
    setLastSavedTime('刚刚');
    showNotification('文档已保存');
  };

  // 显示通知
  const showNotification = (message: string) => {
    const id = notificationIdRef.current++;
    const newNotification = { id, message };
    setNotifications(prev => [...prev, newNotification]);

    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  // 获取过滤后的场景
  const filteredScenes = scenesData.filter(scene =>
    scene.title.toLowerCase().includes(sceneSearchTerm.toLowerCase()) ||
    scene.description.toLowerCase().includes(sceneSearchTerm.toLowerCase())
  );

  // 获取状态显示文本和样式
  const getStatusInfo = (status: string) => {
    const statusMap = {
      'completed': { text: '已完成', class: 'text-text-secondary' },
      'in-progress': { text: '进行中', class: 'text-warning' },
      'draft': { text: '草稿', class: 'text-text-secondary' },
      'not-started': { text: '未开始', class: 'text-text-secondary' }
    };
    return statusMap[status as keyof typeof statusMap] || { text: status, class: 'text-text-secondary' };
  };

  return (
    <div className={`${styles.pageWrapper} ${isDarkMode ? styles.darkMode : ''}`}>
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
                  src="https://s.coze.cn/image/UVAPmjdOUwg/" 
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
                  <a 
                    href="#" 
                    className={`${styles.navItem} ${styles.navItemActive} flex items-center px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <i className="fas fa-edit w-5 text-center mr-3"></i>
                    写作编辑器
                  </a>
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
        <main className="flex-1 ml-64 flex flex-col h-screen">
          {/* 页面头部 */}
          <div className="bg-white border-b border-border-light px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <h1 className="text-xl font-semibold text-text-primary">写作编辑器</h1>
                  <nav className="text-sm text-text-secondary">
                    <span>《星际迷航：新纪元》</span>
                    <i className="fas fa-chevron-right mx-2"></i>
                    <span>写作编辑器</span>
                  </nav>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={handleSave}
                  className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-save"></i>
                  <span>保存</span>
                </button>
                <button 
                  onClick={() => setIsAIAssistantPanelVisible(!isAIAssistantPanelVisible)}
                  className="bg-secondary hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-robot"></i>
                  <span>AI助手</span>
                </button>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 text-text-secondary hover:text-primary transition-colors"
                >
                  <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-lg`}></i>
                </button>
              </div>
            </div>
          </div>

          {/* 分屏区域 */}
          <div className="flex-1 flex">
            {/* 左侧场景列表面板 */}
            <div className={`${isScenePanelCollapsed ? 'w-16' : 'w-80'} bg-white border-r border-border-light flex flex-col`}>
              {/* 场景面板头部 */}
              <div className="p-4 border-b border-border-light">
                <div className="flex items-center justify-between mb-3">
                  {!isScenePanelCollapsed && (
                    <h3 className="font-medium text-text-primary">场景列表</h3>
                  )}
                  <button 
                    onClick={() => setIsScenePanelCollapsed(!isScenePanelCollapsed)}
                    className="text-text-secondary hover:text-primary transition-colors"
                  >
                    <i className={`fas ${isScenePanelCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
                  </button>
                </div>
                {!isScenePanelCollapsed && (
                  <div className="flex items-center space-x-2">
                    <input 
                      type="text" 
                      placeholder="搜索场景..." 
                      value={sceneSearchTerm}
                      onChange={(e) => setSceneSearchTerm(e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <button className="bg-primary hover:bg-secondary text-white px-3 py-2 rounded-lg transition-colors text-sm">
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                )}
              </div>

              {/* 场景列表 */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-2">
                  {filteredScenes.map((scene) => (
                    <div 
                      key={scene.id}
                      onClick={() => handleSceneSwitch(scene.id)}
                      className={`${styles.sceneItem} ${activeSceneId === scene.id ? styles.sceneItemActive : ''} p-3 rounded-lg cursor-pointer transition-colors`}
                    >
                      {!isScenePanelCollapsed && (
                        <>
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-text-primary text-sm">{scene.title}</h4>
                            <span className={`text-xs ${getStatusInfo(scene.status).class}`}>
                              {getStatusInfo(scene.status).text}
                            </span>
                          </div>
                          <p className="text-xs text-text-secondary mb-2">{scene.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-text-secondary">{scene.wordCount}字</span>
                            <div className="flex space-x-1">
                              {scene.tags.map((tag, index) => (
                                <span key={index} className={`text-xs px-2 py-1 rounded-full ${tag.color}`}>
                                  {tag.text}
                                </span>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                      {isScenePanelCollapsed && (
                        <div className="flex items-center justify-center">
                          <i className="fas fa-file-alt text-text-primary"></i>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧编辑区域 */}
            <div className="flex-1 flex flex-col">
              {/* 编辑器工具栏 */}
              <div className={`bg-white border-b border-border-light p-3 ${styles.editorToolbar}`}>
                <div className="flex items-center space-x-2">
                  {/* 格式工具栏 */}
                  <div className="flex items-center space-x-1 border-r border-border-light pr-3">
                    <button 
                      onClick={() => handleEditorCommand('bold')}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <i className="fas fa-bold text-sm"></i>
                    </button>
                    <button 
                      onClick={() => handleEditorCommand('italic')}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <i className="fas fa-italic text-sm"></i>
                    </button>
                    <button 
                      onClick={() => handleEditorCommand('underline')}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <i className="fas fa-underline text-sm"></i>
                    </button>
                    <div className="w-px h-4 bg-border-light mx-1"></div>
                    <button 
                      onClick={() => handleEditorCommand('insertUnorderedList')}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <i className="fas fa-list-ul text-sm"></i>
                    </button>
                    <button 
                      onClick={() => handleEditorCommand('insertOrderedList')}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <i className="fas fa-list-ol text-sm"></i>
                    </button>
                  </div>

                  {/* AI辅助工具栏 */}
                  <div className="flex items-center space-x-1 ml-3">
                    <button 
                      onClick={() => handleAIFunction('polish')}
                      className="bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-lg text-sm hover:bg-opacity-20"
                    >
                      <i className="fas fa-magic mr-1"></i>
                      润色
                    </button>
                    <button 
                      onClick={() => handleAIFunction('plot')}
                      className="bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-lg text-sm hover:bg-opacity-20"
                    >
                      <i className="fas fa-lightbulb mr-1"></i>
                      情节建议
                    </button>
                    <button 
                      onClick={() => handleAIFunction('detail')}
                      className="bg-tertiary bg-opacity-10 text-tertiary px-3 py-2 rounded-lg text-sm hover:bg-opacity-20"
                    >
                      <i className="fas fa-palette mr-1"></i>
                      细节补充
                    </button>
                    <button 
                      onClick={() => handleAIFunction('dialogue')}
                      className="bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-lg text-sm hover:bg-opacity-20"
                    >
                      <i className="fas fa-comments mr-1"></i>
                      对话生成
                    </button>
                  </div>
                </div>
              </div>

              {/* 编辑器内容区 */}
              <div className="flex-1 flex flex-col">
                {/* 场景标题 */}
                <div className="bg-white border-b border-border-light p-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-2">
                    {scenesData.find(scene => scene.id === activeSceneId)?.title || '第2章：遭遇'}
                  </h2>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span><i className="fas fa-user mr-1"></i>POV: 亚历克斯·陈</span>
                    <span><i className="fas fa-clock mr-1"></i>时间: 星际历2347年</span>
                    <span><i className="fas fa-map-marker-alt mr-1"></i>地点: 星际飞船"探索者号"</span>
                  </div>
                </div>

                {/* 编辑区域 */}
                <div className="flex-1 bg-white p-6 overflow-y-auto">
                  <div className="max-w-4xl mx-auto">
                    <div 
                      ref={editorRef}
                      contentEditable="true" 
                      spellCheck="true"
                      onInput={(e) => setEditorContent((e.target as HTMLElement).innerText)}
                      className="min-h-[300px] outline-none"
                    >
                      {editorContent.split('\n').map((paragraph, index) => (
                        <p key={index} className="mb-4 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* AI建议区域 */}
                  <div className="mt-6 max-w-4xl mx-auto">
                    <h3 className="font-medium text-text-primary mb-3">AI写作建议</h3>
                    <div className="space-y-3">
                      {aiSuggestions.map((suggestion) => (
                        <div key={suggestion.id} className={`${styles.aiSuggestion} p-4 rounded-lg`}>
                          <div className="flex items-start justify-between mb-2">
                            <span className={`text-sm font-medium ${
                              suggestion.type === 'polish' ? 'text-primary' :
                              suggestion.type === 'plot' ? 'text-secondary' :
                              'text-tertiary'
                            }`}>
                              {suggestion.title}
                            </span>
                            <button 
                              onClick={() => handleAcceptAISuggestion(suggestion.id)}
                              disabled={suggestion.isAccepted}
                              className={`text-sm ${
                                suggestion.type === 'polish' ? 'text-primary hover:text-secondary' :
                                suggestion.type === 'plot' ? 'text-secondary hover:text-purple-600' :
                                'text-tertiary hover:text-cyan-600'
                              } ${suggestion.isAccepted ? 'opacity-50' : ''}`}
                            >
                              <i className="fas fa-check mr-1"></i>
                              {suggestion.isAccepted ? '已采纳' : '采纳'}
                            </button>
                          </div>
                          <p className="text-sm text-text-secondary mb-2">{suggestion.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 字数统计栏 */}
                <div className="bg-white border-t border-border-light p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-6 text-sm text-text-secondary">
                    <span><i className="fas fa-file-alt mr-1"></i>字数: {wordCount}</span>
                    <span><i className="fas fa-clock mr-1"></i>上次保存: {lastSavedTime}</span>
                    <span><i className="fas fa-edit mr-1"></i>修改: 自动保存</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="text-text-secondary hover:text-primary transition-colors text-sm">
                      <i className="fas fa-eye mr-1"></i>预览
                    </button>
                    <button className="text-text-secondary hover:text-primary transition-colors text-sm">
                      <i className="fas fa-download mr-1"></i>导出
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* AI助手面板 */}
      <div className={`fixed bottom-0 right-0 w-80 bg-white border border-border-light rounded-t-xl shadow-lg transform transition-transform duration-300 z-50 ${
        isAIAssistantPanelVisible ? 'translate-y-0' : 'translate-y-full'
      }`}>
        <div className="p-4 border-b border-border-light">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-text-primary">AI写作助手</h3>
            <button 
              onClick={() => setIsAIAssistantPanelVisible(false)}
              className="text-text-secondary hover:text-primary transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
        <div className="p-4">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-2">写作风格</h4>
              <select 
                value={writingStyle}
                onChange={(e) => setWritingStyle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>默认风格</option>
                <option>科幻风格</option>
                <option>文学风格</option>
                <option>简洁风格</option>
                <option>悬疑风格</option>
              </select>
            </div>
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-2">AI建议类型</h4>
              <div className="space-y-2">
                {Object.entries(aiSuggestionTypes).map(([type, enabled]) => (
                  <label key={type} className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={enabled}
                      onChange={(e) => setAiSuggestionTypes(prev => ({
                        ...prev,
                        [type]: e.target.checked
                      }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-text-secondary">
                      {type === 'polish' && '语言润色'}
                      {type === 'plot' && '情节建议'}
                      {type === 'detail' && '细节补充'}
                      {type === 'dialogue' && '对话生成'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <button 
              onClick={() => showNotification('AI正在分析您的文本并生成建议...')}
              className="w-full bg-primary hover:bg-secondary text-white py-2 rounded-lg transition-colors"
            >
              <i className="fas fa-magic mr-2"></i>生成建议
            </button>
          </div>
        </div>
      </div>

      {/* 通知组件 */}
      {notifications.map((notification) => (
        <div 
          key={notification.id}
          className={`${styles.notification} ${styles.notificationShow}`}
        >
          {notification.message}
        </div>
      ))}
    </div>
  );
};

export default WritingEditor;

