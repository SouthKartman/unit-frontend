import { keyframes, styled } from "styled-components";
import { Typography } from "../typography";
import { Button } from "../button";
import { CloseIcon } from "@/icons/close";

const modalAnimation = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

export const ModalWrapperStyled = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
`;

export const ModalStyled = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  max-width: 500px;
  z-index:3;
  width: 90%;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  animation: ${modalAnimation} 0.2s ease-out;
  position: relative;
  border: 1px solid #f1f5f9;
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
  z-index: 2;
`;

export const ModalTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

export const ModalTitle = styled(Typography).attrs({
  $variant: "h3-semibold",
})`
  color: #1a1a1a;
  margin: 0;
`;

export const ModalCloseButton = styled(Button).attrs({
  children: <CloseIcon width={20} height={20} />,
})`
  background: none;
  border: none;
  padding: 8px;
  color: #6b7280;
  position: absolute;
  top: 16px;
  right: 16px;
  
  &:hover {
    color: #1a1a1a;
    background: #f8fafc;
    border-radius: 6px;
  }
`;

export const ModalBody = styled.div`
  color: #4b5563;
  font-size: 14px;
  line-height: 1.5;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
`;