

export interface InspirationItem {
  id: string;
  type: 'text' | 'image' | 'link' | 'voice' | 'mindmap';
  title: string;
  content: string;
  tags: string[];
  created: string;
  imageUrl?: string;
  audioUrl?: string;
  linkUrl?: string;
}

export interface NewInspirationFormData {
  type: string;
  title: string;
  content: string;
  tags: string;
}

export interface EditInspirationFormData extends NewInspirationFormData {
  id: string;
}

export interface TransformInspirationFormData {
  id: string;
  targetType: string;
  targetProject: string;
}

