// features/subjects/modal/index.tsx
import { useForm } from "effector-forms";
import { useState } from "react";
import { Input } from "@/shared/components/fields/input";
import { Modal, ModalProps } from "@/shared/components/modal";
import { CreateSubjectButton } from "./styled";
import { subjectModalModel } from "../model";
import { styled } from "styled-components";
import { Typography } from "@/shared/components/typography";

// Минимальные стили для улучшения без ломания размеров
const ModalContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormHeader = styled.div`
  margin-bottom: 4px;
`;

const ModalTitle = styled(Typography).attrs({
  $variant: "h2-semibold",
})`
  color: #1e293b;
  margin-bottom: 4px;
  font-size: 18px;
`;

const ModalSubtitle = styled(Typography).attrs({
  $variant: "body-small",
})`
  color: #64748b;
  font-size: 13px;
`;

const FieldWrapper = styled.div`
  position: relative;
  margin-bottom: 8px;
`;

const KeyActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
  margin-bottom: 12px;
`;

const GenerateButton = styled.button<{ $isGenerating?: boolean }>`
  font-size: 12px;
  color: #8b5cf6;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  
  &:hover {
    background: rgba(139, 92, 246, 0.15);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ToggleVisibility = styled.button`
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 3px;
  
  &:hover {
    background: #f1f5f9;
  }
`;

const KeyHint = styled.div`
  background: rgba(139, 92, 246, 0.05);
  border: 1px solid rgba(139, 92, 246, 0.1);
  border-radius: 8px;
  padding: 12px;
  margin-top: 8px;
`;

const HintTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
  font-size: 12px;
  font-weight: 600;
  color: #1e293b;
`;

const HintText = styled.div`
  font-size: 11px;
  color: #64748b;
  line-height: 1.4;
`;

const PreviewCard = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
`;

const PreviewHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
`;

const PreviewIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  font-weight: 600;
`;

const PreviewContent = styled.div`
  flex: 1;
`;

const PreviewName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 2px;
`;

const PreviewStatus = styled.div`
  font-size: 11px;
  color: #64748b;
`;

const PreviewBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  font-size: 11px;
  color: #64748b;
  margin-top: 8px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 16px;
`;

const CancelButton = styled.button`
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  color: #64748b;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
  }
`;

export const CreateSubjectModal = ({ onClose, ...props }: ModalProps) => {
  const form = useForm(subjectModalModel.$createSubjectForm);
  const [showKey, setShowKey] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateRandomKey = () => {
    setIsGenerating(true);
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    form.fields.pass_key.onChange(result);
    
    setTimeout(() => setIsGenerating(false), 300);
  };

  const handleSubmit = () => {
    if (form.isValid) {
      form.submit();
      if (onClose) onClose();
    }
  };

  return (
    <Modal 
      title={
        <FormHeader>
          <ModalTitle>Создание предмета</ModalTitle><br></br>
          <ModalSubtitle>Заполните информацию о новом предмете</ModalSubtitle>
        </FormHeader>
      }
      onClose={onClose}
      {...props}
    >
      <ModalContentWrapper>
        <div>
          <Input
            placeholder="Алгоритмизация"
            label={
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '4px',
                fontSize: '13px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                <span className="text-black">Название предмета</span>
                <span style={{ color: '#ef4444' }}>*</span>
              </div>
            }
            value={form.fields.name.value}
            error={form.fields.name.errors.map((e) => e.errorText || "")}
            onChange={form.fields.name.onChange}
            onClear={form.fields.name.reset}
            style={{
              fontSize: '14px',
              padding: '10px 12px',
              borderRadius: '6px',
              border: '1px solid #d1d5db'
            }}
          />
        </div>

        <div>
          <FieldWrapper>
            <Input
              placeholder={showKey ? "math2024" : "••••••"}
              label={
                <div style={{ 
                  fontSize: '13px',
                  fontWeight: '500',
                  color: '#374151',
                  marginBottom: '4px'
                }}>
                  Ключ для присоединения
                </div>
              }
              value={form.fields.pass_key.value}
              onChange={form.fields.pass_key.onChange}
              onClear={form.fields.pass_key.reset}
              type={showKey ? "text" : "password"}
              style={{
                fontSize: '14px',
                padding: '10px 12px',
                paddingRight: '10px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                fontFamily: showKey ? 'inherit' : 'monospace',
                letterSpacing: showKey ? 'normal' : '1px'
              }}
            />
          </FieldWrapper>

          <KeyActions>
            <GenerateButton
              onClick={generateRandomKey}
              disabled={isGenerating}
              $isGenerating={isGenerating}
            >
              {isGenerating ? 'Генерируем...' : 'Сгенерировать ключ'}
            </GenerateButton>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>
              Оставьте пустым для открытого доступа
            </div>
          </KeyActions>

          <KeyHint>
            <HintTitle>
              <span>🔑</span>
              <span className="text-black">Что это за ключ?</span>
            </HintTitle>
            <HintText>
              Студенты введут этот ключ, чтобы присоединиться к вашему предмету. 
              Без ключа присоединение будет доступно всем.
            </HintText>
          </KeyHint>
        </div>

        {form.fields.name.value && (
          <PreviewCard>
            <div style={{ 
              fontSize: '12px', 
              fontWeight: '600', 
              color: '#475569',
              marginBottom: '8px'
            }}>
              Предпросмотр:
            </div>
            
            <PreviewHeader>
              <PreviewIcon>
                {form.fields.name.value.charAt(0).toUpperCase()}
              </PreviewIcon>
              <PreviewContent>
                <PreviewName>{form.fields.name.value}</PreviewName>
                <PreviewStatus>
                  {form.fields.pass_key.value 
                    ? `Ключ доступа: ${form.fields.pass_key.value}`
                    : 'Открытый доступ'
                  }
                </PreviewStatus>
              </PreviewContent>
            </PreviewHeader>
            
            <PreviewBadge>
              <span>👨‍🏫</span>
              <span className="text-black">Преподаватель: Вы</span>
            </PreviewBadge>
          </PreviewCard>
        )}

        <ButtonGroup>
          <CancelButton type="button" onClick={onClose}>
            Отмена
          </CancelButton>
          <CreateSubjectButton 
            onClick={handleSubmit}
            disabled={!form.isValid}
          >
            Создать предмет
          </CreateSubjectButton>
        </ButtonGroup>
      </ModalContentWrapper>
    </Modal>
  );
};