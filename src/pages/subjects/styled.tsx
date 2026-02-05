// pages/subjects/ui/styled.ts
import { Button } from "@/shared/components/button";
import { Typography } from "@/shared/components/typography";
import { styled } from "styled-components";

export const SubjectsPageWrapper = styled.div`
  grid-area: content;
  display: flex;
  padding: 24px;
  min-height: calc(100vh - 64px);
  background: ${({ theme }) => theme?.colors?.grayScale?.bg || "#f8fafc"};
`;

export const SubjectsPageContainer = styled.div`
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
`;

export const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const PageTitle = styled(Typography).attrs({
  $variant: "h1-semibold",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray9 || "#1e293b"};
  margin: 0;
`;

export const PageSubtitle = styled(Typography).attrs({
  $variant: "body-medium",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray6 || "#64748b"};
  margin: 0;
`;

export const HeaderActions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const CreateSubjectButton = styled(Button).attrs(({ children }) => ({
  children: (
    <>

      <Typography $variant="p-medium">{children}</Typography>
    </>
  ),
  $variant: "primary",
}))`
  padding: 10px 20px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
`;

export const FilterContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const FilterButton = styled(Button).attrs({
  $variant: "outline",
})`
  padding: 8px 16px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  
  svg {
    width: 14px;
    height: 14px;
  }
`;

export const SearchInput = styled.input`
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
  border-radius: 8px;
  background: white;
  font-size: 14px;
  width: 300px;
  transition: all 0.2s;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme?.colors?.primary?.main || "#3b82f6"};
    box-shadow: 0 0 0 3px ${({ theme }) => theme?.colors?.primary?.light ? `${theme.colors.primary.light}20` : "rgba(59, 130, 246, 0.1)"};
  }
  
  &::placeholder {
    color: ${({ theme }) => theme?.colors?.grayScale?.gray5 || "#94a3b8"};
  }
`;

export const SubjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  padding: 8px 0;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  background: white;
  border-radius: 12px;
  border: 2px dashed ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
`;

export const EmptyStateIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${({ theme }) => theme?.colors?.primary?.light ? `${theme.colors.primary.light}15` : "rgba(59, 130, 246, 0.08)"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  
  svg {
    width: 40px;
    height: 40px;
    color: ${({ theme }) => theme?.colors?.primary?.main || "#3b82f6"};
  }
`;

export const EmptyStateTitle = styled(Typography).attrs({
  $variant: "h3-medium",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray8 || "#334155"};
  margin-bottom: 8px;
`;

export const EmptyStateDescription = styled(Typography).attrs({
  $variant: "body-medium",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray6 || "#64748b"};
  margin-bottom: 20px;
  max-width: 400px;
`;

export const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;

export const StatCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
`;

export const StatValue = styled(Typography).attrs({
  $variant: "h2-semibold",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray9 || "#1e293b"};
  margin-bottom: 4px;
`;

export const StatLabel = styled(Typography).attrs({
  $variant: "body-small",
})`
  color: ${({ theme }) => theme?.colors?.grayScale?.gray6 || "#64748b"};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const ViewToggle = styled.div`
  display: flex;
  background: white;
  padding: 4px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme?.colors?.grayScale?.gray2 || "#e2e8f0"};
  width: fit-content;
`;

export const ViewButton = styled.button<{ $active?: boolean }>`
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  background: ${({ $active, theme }) => 
    $active ? (theme?.colors?.primary?.main || "#3b82f6") : "transparent"};
  color: ${({ $active }) => $active ? "white" : "#64748b"};
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background: ${({ $active, theme }) => 
      $active ? (theme?.colors?.primary?.main || "#3b82f6") : (theme?.colors?.grayScale?.gray1 || "#f1f5f9")};
  }
`;