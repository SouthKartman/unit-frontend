// shared/styled/index.ts
import { Typography } from "@/components/typography";
import { styled } from "styled-components";

export const SidebarStyled = styled.div<{ $isTeacher?: boolean }>`
  grid-area: sidebar;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px 20px;
  background: ${({ $isTeacher }) => 
    $isTeacher 
      ? 'linear-gradient(180deg, #fafafa 0%, #ffffff 100%)' 
      : 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)'};
  border-right: 1px solid ${({ $isTeacher }) => 
    $isTeacher 
      ? 'rgba(139, 92, 246, 0.1)' 
      : 'rgba(14, 165, 233, 0.1)'};
  overflow: hidden;
  height: 100vh;
  position: sticky;
  top: 0;
  box-shadow: ${({ $isTeacher }) => 
    $isTeacher 
      ? 'inset -8px 0 16px -12px rgba(139, 92, 246, 0.15)' 
      : 'inset -8px 0 16px -12px rgba(14, 165, 233, 0.15)'};
`;

export const SidebarHeading = styled(Typography).attrs({
  $variant: "h3-semibold",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray9 || '#1e293b'};
  margin: 0;
  padding: 12px 8px;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 8px;
    right: 8px;
    height: 2px;
    background: ${({ theme }) => theme?.colors?.primary?.main || 'linear-gradient(90deg, #8b5cf6, #0ea5e9)'};
    border-radius: 1px;
    opacity: 0.5;
  }
`;

export const SidebarScrollbar = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px 4px 4px 0;
  margin: 0 -4px;
  
  /* Стилизация скроллбара */
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 2px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 2px;
    transition: background 0.2s ease;
    
    &:hover {
      background: rgba(0, 0, 0, 0.15);
    }
  }
  
  /* Firefox */
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.1) transparent;
`;

export const SidebarItem = styled.div<{ $isTeacher?: boolean; $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  margin-bottom: 10px;
  background: ${({ $active, $isTeacher }) => 
    $active 
      ? ($isTeacher ? 'rgba(139, 92, 246, 0.08)' : 'rgba(14, 165, 233, 0.08)') 
      : 'white'};
  border-radius: 12px;
  border: 1px solid ${({ $active, $isTeacher }) => 
    $active 
      ? ($isTeacher ? 'rgba(139, 92, 246, 0.2)' : 'rgba(14, 165, 233, 0.2)') 
      : '#f1f5f9'};
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  
  &:hover {
    background: ${({ $active, $isTeacher }) => 
      $active 
        ? ($isTeacher ? 'rgba(139, 92, 246, 0.12)' : 'rgba(14, 165, 233, 0.12)') 
        : '#f8fafc'};
    border-color: ${({ $isTeacher }) => 
      $isTeacher ? 'rgba(139, 92, 246, 0.3)' : 'rgba(14, 165, 233, 0.3)'};
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    
    &::before {
      opacity: 1;
    }
  }
  
  &:active {
    transform: translateX(2px);
    transition-duration: 0.1s;
  }
  
  /* Акцентная полоска слева */
  &::before {
    content: '';
    position: absolute;
    left: -1px;
    top: 8px;
    bottom: 8px;
    width: 3px;
    background: ${({ $isTeacher }) => 
      $isTeacher 
        ? 'linear-gradient(to bottom, #8b5cf6, #7c3aed)' 
        : 'linear-gradient(to bottom, #0ea5e9, #0284c7)'};
    border-radius: 0 2px 2px 0;
    opacity: ${({ $active }) => $active ? 1 : 0};
    transition: opacity 0.2s ease;
  }
`;

export const SidebarItemText = styled(Typography).attrs({
  $variant: "p-medium",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray8 || '#334155'};
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.2s ease;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  
  ${SidebarItem}:hover & {
    color: ${({ theme }) => theme?.colors?.grayScale?.gray9 || '#1e293b'};
  }
  
  ${SidebarItem}[$active="true"] & {
    color: ${({ theme }) => theme?.colors?.primary?.main || '#0ea5e9'};
    font-weight: 600;
  }
`;

export const SidebarItemNumber = styled.div<{ $isTeacher?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  border-radius: 8px;
  background: ${({ $isTeacher }) => 
    $isTeacher 
      ? 'rgba(139, 92, 246, 0.1)' 
      : 'rgba(14, 165, 233, 0.1)'};
  color: ${({ $isTeacher }) => 
    $isTeacher ? '#7c3aed' : '#0284c7'};
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
  transition: all 0.2s ease;
  
  ${SidebarItem}:hover & {
    background: ${({ $isTeacher }) => 
      $isTeacher 
        ? 'rgba(139, 92, 246, 0.15)' 
        : 'rgba(14, 165, 233, 0.15)'};
    transform: scale(1.05);
  }
  
  ${SidebarItem}[$active="true"] & {
    background: ${({ $isTeacher }) => 
      $isTeacher 
        ? 'rgba(139, 92, 246, 0.2)' 
        : 'rgba(14, 165, 233, 0.2)'};
    color: ${({ $isTeacher }) => 
      $isTeacher ? '#6d28d9' : '#0369a1'};
  }
`;

export const SidebarItemBadge = styled.div<{ $isTeacher?: boolean; $type?: 'success' | 'warning' | 'info' }>`
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
  background: ${({ $isTeacher, $type }) => {
    if ($type === 'success') return 'rgba(16, 185, 129, 0.1)';
    if ($type === 'warning') return 'rgba(245, 158, 11, 0.1)';
    if ($type === 'info') return 'rgba(14, 165, 233, 0.1)';
    return $isTeacher ? 'rgba(139, 92, 246, 0.1)' : 'rgba(100, 116, 139, 0.1)';
  }};
  color: ${({ $isTeacher, $type }) => {
    if ($type === 'success') return '#10b981';
    if ($type === 'warning') return '#f59e0b';
    if ($type === 'info') return '#0ea5e9';
    return $isTeacher ? '#7c3aed' : '#64748b';
  }};
  border: 1px solid ${({ $isTeacher, $type }) => {
    if ($type === 'success') return 'rgba(16, 185, 129, 0.2)';
    if ($type === 'warning') return 'rgba(245, 158, 11, 0.2)';
    if ($type === 'info') return 'rgba(14, 165, 233, 0.2)';
    return $isTeacher ? 'rgba(139, 92, 246, 0.2)' : 'rgba(100, 116, 139, 0.2)';
  }};
  flex-shrink: 0;
`;

export const SidebarFooter = styled.div`
  padding-top: 16px;
  margin-top: auto;
  border-top: 1px solid #f1f5f9;
  font-size: 12px;
  color: #64748b;
  text-align: center;
  
  small {
    display: block;
    margin-bottom: 4px;
    opacity: 0.7;
  }
`;

export const SidebarEmptyState = styled.div<{ $isTeacher?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
  color: #94a3b8;
  
  &::before {
    content: '📚';
    font-size: 32px;
    margin-bottom: 16px;
    opacity: 0.5;
  }
  
  h4 {
    font-size: 15px;
    font-weight: 600;
    color: #64748b;
    margin-bottom: 8px;
  }
  
  p {
    font-size: 13px;
    line-height: 1.5;
    max-width: 200px;
  }
`;