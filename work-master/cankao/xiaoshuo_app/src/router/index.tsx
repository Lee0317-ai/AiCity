import { createBrowserRouter, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ErrorBoundary } from '../components/ErrorBoundary';

import P_dashboard from '../pages/p-dashboard';
import P_project_management from '../pages/p-project_management';
import P_idea_generation from '../pages/p-idea_generation';
import P_character_management from '../pages/p-character_management';
import P_plot_design from '../pages/p-plot_design';
import P_scene_planning from '../pages/p-scene_planning';
import P_writing_editor from '../pages/p-writing_editor';
import P_review_optimization from '../pages/p-review_optimization';
import P_goal_tracking from '../pages/p-goal_tracking';
import P_inspiration_collection from '../pages/p-inspiration_collection';
import P_collaboration_settings from '../pages/p-collaboration_settings';
import P_share_work from '../pages/p-share_work';
import P_copyright_protection from '../pages/p-copyright_protection';
import P_template_management from '../pages/p-template_management';
import P_data_analytics from '../pages/p-data_analytics';
import P_user_settings from '../pages/p-user_settings';
import NotFoundPage from './NotFoundPage';
import ErrorPage from './ErrorPage';

function Listener() {
  const location = useLocation();
  useEffect(() => {
    const pageId = 'P-' + location.pathname.replace('/', '').toUpperCase();
    console.log('当前pageId:', pageId, ', pathname:', location.pathname, ', search:', location.search);
    if (typeof window === 'object' && window.parent && window.parent.postMessage) {
      window.parent.postMessage({
        type: 'chux-path-change',
        pageId: pageId,
        pathname: location.pathname,
        search: location.search,
      }, '*');
    }
  }, [location]);

  return <Outlet />;
}

// 使用 createBrowserRouter 创建路由实例
const router = createBrowserRouter([
  {
    path: '/',
    element: <Listener />,
    children: [
      {
    path: '/',
    element: <Navigate to='/dashboard' replace={true} />,
  },
      {
    path: '/dashboard',
    element: (
      <ErrorBoundary>
        <P_dashboard />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/project-management',
    element: (
      <ErrorBoundary>
        <P_project_management />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/idea-generation',
    element: (
      <ErrorBoundary>
        <P_idea_generation />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/character-management',
    element: (
      <ErrorBoundary>
        <P_character_management />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/plot-design',
    element: (
      <ErrorBoundary>
        <P_plot_design />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/scene-planning',
    element: (
      <ErrorBoundary>
        <P_scene_planning />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/writing-editor',
    element: (
      <ErrorBoundary>
        <P_writing_editor />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/review-optimization',
    element: (
      <ErrorBoundary>
        <P_review_optimization />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/goal-tracking',
    element: (
      <ErrorBoundary>
        <P_goal_tracking />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/inspiration-collection',
    element: (
      <ErrorBoundary>
        <P_inspiration_collection />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/collaboration-settings',
    element: (
      <ErrorBoundary>
        <P_collaboration_settings />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/share-work',
    element: (
      <ErrorBoundary>
        <P_share_work />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/copyright-protection',
    element: (
      <ErrorBoundary>
        <P_copyright_protection />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/template-management',
    element: (
      <ErrorBoundary>
        <P_template_management />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/data-analytics',
    element: (
      <ErrorBoundary>
        <P_data_analytics />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '/user-settings',
    element: (
      <ErrorBoundary>
        <P_user_settings />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
  },
      {
    path: '*',
    element: <NotFoundPage />,
  },
    ]
  }
]);

export default router;