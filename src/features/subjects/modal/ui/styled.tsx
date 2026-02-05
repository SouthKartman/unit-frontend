// features/subjects/modal/styled.ts
import { styled } from "styled-components";
import { Button } from "@/shared/components/button";
import { Typography } from "@/shared/components/typography";

export const CreateSubjectButton = styled(Button).attrs(({ children }) => ({
  children: <Typography $variant="p-medium">{children}</Typography>,
}))<{ disabled?: boolean }>`
  flex: 2;
  padding: 10px 16px;
  border-radius: 6px;
  background: ${({ disabled }) => 
    disabled 
      ? '#d1d5db' 
      : 'linear-gradient(135deg, #ffffff 0%, #ffffff 100%)'};
  color: white;
  border: none;
  font-weight: 500;
  font-size: 13px;
  transition: all 0.2s ease;
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover:not(:disabled) {
    background: ${({ disabled }) => 
      disabled 
        ? '#d1d5db' 
        : 'linear-gradient(135deg, #c1daff 0%, #c1daff 100%)'};
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(139, 92, 246, 0.3);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.7;
  }
`;