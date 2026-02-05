// widgets/teacher-sidebar/modal/styled.ts
import { Button } from "@/components/button";
import { Typography } from "@/components/typography";
import { styled } from "styled-components";
import { Modal } from "@/shared/components/modal";

export const CreateLabModalStyled = styled(Modal)`
  .modal-content {
    border-radius: 12px;
    border: 1px solid #e5e7eb;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    max-width: 600px;
    width: 90vw;
    max-height: 90vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .modal-header {
    padding: 16px 20px;
    border-bottom: 1px solid #e5e7eb;
    background: #f9fafb;
    flex-shrink: 0;
    
    h2 {
      font-size: 18px;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }
  }

  .modal-body {
    padding: 0;
    overflow: hidden;
    flex: 1;
  }

  .modal-footer {
    padding: 0;
    border-top: none;
    flex-shrink: 0;
  }
`;

export const CreateLabButton = styled(Button).attrs(({ children }) => ({
  children: <Typography $variant="p-medium">{children}</Typography>,
}))`
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  background: linear-gradient(135deg, #bfd0ffcd, #5d85f5cd);
  color: white;
  border: none;
  font-weight: 500;
  font-size: 15px;
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #ffffff, #ffffff);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(168, 168, 168, 0.2);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    background: #d1d5db;
    cursor: not-allowed;
    opacity: 0.7;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.3);
  }
`;