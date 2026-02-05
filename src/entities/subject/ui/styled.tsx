// entities/subject/ui/styled.ts (обновленная карточка)
import { Button } from "@/shared/components/button";
import { Typography } from "@/shared/components/typography";
import { styled, css } from "styled-components";

export const SubjectCardStyled = styled(Button).attrs({
  className: "d-flex flex-column",
})<{ $variant?: "default" | "teacher" | "student" }>`
  width: 100%;
  min-height: 160px;
  padding: 1.5rem;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  user-select: none;
  border: none;
  position: relative;
  overflow: hidden;
  text-align: left;
  align-items: flex-start;
  
  /* Shadow and hover effects */
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme?.colors?.primary?.main || "#3b82f6"};
  }
  
  &:active {
    transform: translateY(0);
    transition-duration: 0.1s;
  }
  
  /* Teacher variant */
  ${({ $variant, theme }) => 
    $variant === "teacher" && css`
      border-left: 4px solid ${theme?.colors?.primary?.main || "#3b82f6"};
      background: linear-gradient(135deg, 
        ${theme?.colors?.primary?.light ? `${theme.colors.primary.light}08` : "rgba(59, 130, 246, 0.03)"} 0%, 
        transparent 100%);
    `}
  
  /* Student variant */
  ${({ $variant, theme }) => 
    $variant === "student" && css`
      border-left: 4px solid ${theme?.colors?.success?.main || "#10b981"};
      background: linear-gradient(135deg, 
        ${theme?.colors?.success?.light ? `${theme.colors.success.light}08` : "rgba(16, 185, 129, 0.03)"} 0%, 
        transparent 100%);
    `}
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  margin-bottom: 12px;
`;

export const SubjectIcon = styled.div<{ $color?: string }>`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: ${({ theme, $color }) => 
    $color === "blue" ? (theme?.colors?.primary?.light ? `${theme.colors.primary.light}20` : "rgba(59, 130, 246, 0.1)") :
    $color === "green" ? (theme?.colors?.success?.light ? `${theme.colors.success.light}20` : "rgba(16, 185, 129, 0.1)") :
    $color === "purple" ? "rgba(139, 92, 246, 0.1)" :
    $color === "orange" ? "rgba(249, 115, 22, 0.1)" :
    (theme?.colors?.grayScale?.gray2 || "#e2e8f0")};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  svg {
    width: 24px;
    height: 24px;
    color: ${({ theme, $color }) => 
      $color === "blue" ? (theme?.colors?.primary?.main || "#3b82f6") :
      $color === "green" ? (theme?.colors?.success?.main || "#10b981") :
      $color === "purple" ? "#8b5cf6" :
      $color === "orange" ? "#f97316" :
      (theme?.colors?.grayScale?.gray6 || "#64748b")};
  }
`;

export const CardTitle = styled(Typography).attrs({
  $variant: "h3-medium",
  className: "mb-1",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray9 || "#1e293b"};
  font-weight: 600;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
  margin-right: 12px;
`;

export const CardBadge = styled.span<{ $type?: "teacher" | "student" | "default" }>`
  font-size: 0.75rem;
  padding: 4px 8px;
  border-radius: 20px;
  font-weight: 500;
  background-color: ${({ theme, $type }) => {
    switch ($type) {
      case 'teacher': return theme?.colors?.primary?.light ? `${theme.colors.primary.light}20` : "rgba(59, 130, 246, 0.1)";
      case 'student': return theme?.colors?.success?.light ? `${theme.colors.success.light}20` : "rgba(16, 185, 129, 0.1)";
      default: return theme?.colors?.grayScale?.gray2 || "#e2e8f0";
    }
  }};
  color: ${({ theme, $type }) => {
    switch ($type) {
      case 'teacher': return theme?.colors?.primary?.main || "#3b82f6";
      case 'student': return theme?.colors?.success?.main || "#10b981";
      default: return theme?.colors?.grayScale?.gray7 || "#475569";
    }
  }};
  white-space: nowrap;
`;

export const CardDescription = styled(Typography).attrs({
  $variant: "body-small",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray6 || "#64748b"};
  line-height: 1.5;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const CardStats = styled.div`
  display: flex;
  gap: 16px;
  margin-top: auto;
  width: 100%;
`;

export const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  
  svg {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme?.colors?.grayScale?.gray5 || "#94a3b8"};
  }
`;

export const StatText = styled(Typography).attrs({
  $variant: "body-small",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray7 || "#475569"};
  font-weight: 500;
`;

export const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
`;

export const TeacherInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TeacherAvatar = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ theme }) => theme?.colors?.primary?.light ? `${theme.colors.primary.light}20` : "rgba(59, 130, 246, 0.1)"};
  color: ${({ theme }) => theme?.colors?.primary?.main || "#3b82f6"};
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TeacherName = styled(Typography).attrs({
  $variant: "body-small",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray7 || "#475569"};
`;

export const UpdatedAt = styled(Typography).attrs({
  $variant: "body-small",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray5 || "#94a3b8"};
  font-size: 11px;
`;