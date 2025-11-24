import React from 'react';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  date: string;
  uploader: string;
  uploaderAvatar: string;
  category: string;
  description: string;
  tags: string[];
  quality?: 'HD' | '4K' | 'FHD';
}

export interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export enum ViewMode {
  Grid = 'GRID',
  List = 'LIST'
}