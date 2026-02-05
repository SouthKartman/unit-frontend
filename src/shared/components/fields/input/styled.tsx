import { styled } from "styled-components";
import { Button } from "@/components/button";
import { CloseIcon } from "@/icons/close";

export const InputWrapper = styled.div`
  width: 100%;
`;

export const InputStyled = styled.div`
  padding: 12px 16px;
  background-color: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  position: relative;
  
  &:hover {
    border-color: #9ca3af;
  }
  
  &:focus-within {
    border-color: #0ea5e9;
    outline: 2px solid rgba(14, 165, 233, 0.1);
  }
`;

export const InputField = styled.input`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #1a1a1a;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const InputCloseButton = styled(Button).attrs({
  children: <CloseIcon width={14} height={14} />,
})`
  position: absolute;
  top: 50%;
  right: 12px;
  transform: translateY(-50%);
  padding: 4px;
  background: transparent;
  border: none;
  color: #9ca3af;
  
  &:hover {
    color: #6b7280;
  }
  
  display: ${({ children }) => children ? 'flex' : 'none'};
`;