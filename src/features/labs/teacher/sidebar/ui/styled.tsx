// widgets/teacher-sidebar/styled.ts
import { Button } from "@/components/button";
import { Typography } from "@/components/typography";
import { CloseIcon } from "@/icons/close";
import { styled } from "styled-components";

export const TeacherSidebarItemDeleteButton = styled(Button).attrs({
  children: <CloseIcon width={12} height={12} />,
  tabIndex: -1,
})`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
  min-width: 28px;
  min-height: 28px;
  background: rgba(239, 68, 68, 0.08);
  border-radius: 8px;
  border: 1px solid rgba(239, 68, 68, 0.15);
  color: #ef4444;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background: rgba(239, 68, 68, 0.15);
    border-color: rgba(239, 68, 68, 0.3);
    color: #dc2626;
    transform: scale(1.05);
    box-shadow: 0 2px 8px rgba(239, 68, 68, 0.15);
  }
  
  &:active {
    transform: scale(0.95);
    transition-duration: 0.1s;
  }
`;

export const TeacherSidebarAddLab = styled(Button).attrs(({ children }) => ({
  children: <Typography $variant="p-medium">{children}</Typography>,
}))`
  position: sticky;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  margin: 16px 0;
  background: linear-gradient(135deg, #ffffff 0%, #ffffff 100%);
  color: white;
  border-radius: 12px;
  border: none;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: -0.01em;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.2);
  z-index: 10;
  
  &:hover {
    background: linear-gradient(135deg, #e2eeff 0%, #7da4df 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
    color: #fff;
  }
  
  &:active {
    transform: translateY(0);
    transition-duration: 0.1s;
  }
  
`;

// Новые стили для улучшенных карточек
export const LabCard = styled.div<{ $isTeacher?: boolean }>`
  background: white;
  border-radius: 14px;
  border: 1px solid rgba(139, 92, 246, 0.12);
  padding: 16px;
  margin-bottom: 12px;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  
  &:hover {
    border-color: rgba(139, 92, 246, 0.25);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }
  
  &:active {
    transform: translateY(0);
    transition-duration: 0.1s;
  }
  
  /* Градиентная полоска слева */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 8px;
    bottom: 8px;
    width: 4px;
    background: linear-gradient(to bottom, #0a58ca, #0a58ca);
    border-radius: 0 2px 2px 0;
    opacity: 0.8;
  }
`;

export const LabCardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
`;

export const LabNumber = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(139, 92, 246, 0.05));
  color: #0a58ca;
  font-size: 15px;
  font-weight: 700;
  flex-shrink: 0;
  border: 1px solid rgba(139, 92, 246, 0.15);
  transition: all 0.2s ease;
  
  ${LabCard}:hover & {
    transform: scale(1.05);
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(139, 92, 246, 0.08));
  }
`;

export const LabTitle = styled(Typography).attrs({
  $variant: "p-medium",
})`
  color: #1e293b;
  font-weight: 600;
  font-size: 14px;
  line-height: 1.4;
  flex: 1;
  margin-right: 8px;
  transition: color 0.2s ease;
  
  ${LabCard}:hover & {
    color: #0f172a;
  }
`;

export const LabCardContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const LabStats = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const LabStat = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: rgba(139, 92, 246, 0.05);
  border-radius: 6px;
  border: 1px solid rgba(139, 92, 246, 0.1);
  font-size: 11px;
  color: #64748b;
  
  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #0a58ca;
  }
  
  &:nth-child(2)::before {
    background: #10b981;
  }
  
  &:nth-child(3)::before {
    background: #f59e0b;
  }
`;

export const LabId = styled.div`
  font-size: 10px;
  color: #94a3b8;
  font-family: 'SF Mono', 'Roboto Mono', monospace;
  letter-spacing: -0.02em;
  background: #f8fafc;
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid #f1f5f9;
`;

export const LabCardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
`;

export const LabStatus = styled.div`
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.03em;
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.2);
`;

export const ViewButton = styled(Button)`
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: rgba(14, 165, 233, 0.08);
  color: #0a58ca;
  border: 1px solid rgba(14, 165, 233, 0.15);
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(14, 165, 233, 0.12);
    transform: scale(1.05);
    border-color: rgba(14, 165, 233, 0.25);
  }
`;