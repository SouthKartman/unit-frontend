// shared/styled/index.ts (обновляем стили сайдбара)
import { Typography } from "@/components/typography";
import { styled } from "styled-components";

export const SidebarStyled = styled.div<{ $isTeacher?: boolean }>`
  grid-area: sidebar;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: ${({ $isTeacher }) => 
    $isTeacher 
      ? 'linear-gradient(180deg, #ffffff 0%, #ffffff 100%)' 
      : '#ffffff'};
  border-right: 1px solid ${({ $isTeacher, theme }) => 
    $isTeacher 
      ? '#e2e8f0' 
      : theme?.colors?.grayScale?.gray3 || '#dee2e6'};
  overflow: hidden;
  min-height: 100vh;
  position: relative;
`;

export const SidebarHeading = styled(Typography).attrs({
  $variant: "h3-semibold",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray1 || '#1e293b'};
  margin: 0;
  padding: 8px 4px;
  border-bottom: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || '#ffffff'};
`;

export const SidebarScrollbar = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 8px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;
    
    &:hover {
      background: #94a3b8;
    }
  }
`;

export const SidebarItem = styled.div<{ $isTeacher?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  margin-bottom: 8px;
  background: ${({ $isTeacher }) => 
    $isTeacher ? 'white' : 'transparent'};
  border-radius: 10px;
  border: 1px solid ${({ $isTeacher, theme }) => 
    $isTeacher 
      ? '#000000' 
      : theme?.colors?.grayScale?.gray2 || '#000000'};
  transition: all 0.2s ease;
  cursor: pointer;
  position: relative;
  
  &:hover {
    background: ${({ $isTeacher }) => 
      $isTeacher ? '#ffffff' : '#f1f5f9'};
    border-color: ${({ $isTeacher }) => 
      $isTeacher ? '#8b5cf6' : '#0ea5e9'};
    transform: translateX(2px);
    
    & > button:first-child {
      color: ${({ $isTeacher }) => 
        $isTeacher ? '#7c3aed' : '#0ea5e9'};
    }
  }
  
  &:active {
    transform: translateX(0);
  }
`;

export const SidebarItemText = styled(Typography).attrs({
  $variant: "p-medium",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray5 || '#000000'};
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.2s ease;
`;