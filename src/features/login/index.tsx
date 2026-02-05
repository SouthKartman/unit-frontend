import React from "react";
import { Modal } from "@/components/modal";
import { Input } from "@/components/fields/input";
import { useUnit } from "effector-react";
import { loginModalModel } from "./model";
import { SubmitButton } from "@/components/fields/submit";
import { TextButton } from "@/components/text-button";

export interface LoginModalProps {
  open?: boolean;
  onChangeToSignUp?: () => unknown;
}

export const LoginModal: React.FC<LoginModalProps> = React.memo(
  ({ open, onChangeToSignUp }) => {
    const setEmail = useUnit(loginModalModel.setEmail);
    const email = useUnit(loginModalModel.$email);

    const setPass = useUnit(loginModalModel.setPassword);
    const pass = useUnit(loginModalModel.$password);

    const submit = useUnit(loginModalModel.submit);

    if (!open) return null;

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      submit();
    };

    return (
      <Modal 
        title="Вход в систему" 
        open={open} 
        closable={false}
        style={{ maxWidth: '800px' }}
        bodyStyle={{ padding: '24px' }}
      >
        <div style={{ 
          display: 'flex', 
          gap: '40px',
          minHeight: '400px'
        }}>
          {/* Левая колонка - форма */}
          <div style={{ 
            flex: 1.2,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ 
                fontSize: '20px', 
                fontWeight: '600',
                marginBottom: '8px',
                color: '#1a1a1a'
              }}>
                Введите данные
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                margin: 0
              }}>
                Для доступа к образовательной платформе
              </p>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <Input
                  placeholder="example@email.com"
                  onChange={setEmail}
                  onClear={() => setEmail("")}
                  value={email}
                  type="email"
                />
              </div>
              
              <div>
                <Input
                  placeholder="Пароль"
                  onChange={setPass}
                  onClear={() => setPass("")}
                  value={pass}
                  type="password"
                />
              </div>
              
              <div style={{ marginTop: '8px' }}>
                <SubmitButton 
                  fullWidth 
                  onClick={submit} 
                  type="submit"
                  style={{ 
                    padding: '12px',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  Войти
                </SubmitButton>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: '12px',
                margin: '16px 0'
              }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }} />
                <span style={{ 
                  fontSize: '13px',
                  color: '#6b7280'
                }}>
                  или
                </span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }} />
              </div>
              
              <TextButton 
                onClick={onChangeToSignUp}
                style={{ 
                  width: '100%',
                  padding: '12px',
                  textAlign: 'center',
                  fontSize: '15px'
                }}
              >
                Создать аккаунт
              </TextButton>
            </form>
          </div>
          
          {/* Правая колонка - QR код */}
          <div style={{ 
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: '40px',
            borderLeft: '1px solid #f1f5f9'
          }}>
            {/* QR код как картинка */}
            <div style={{ 
              width: '200px',
              height: '200px',
              backgroundColor: '#f8fafc',
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              overflow: 'hidden',
              padding: '8px'
            }}>
              {/* Вариант 1: Локальный файл в public */}
              <img 
                src="/public/qr-code.png" 
                alt="QR Code для быстрого входа"
                style={{ 
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
                onError={(e) => {
                  // Fallback если картинка не загрузилась
                  e.currentTarget.style.display = 'none';
                  const fallbackDiv = document.createElement('div');
                  fallbackDiv.style.cssText = `
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(45deg, #f0f9ff 25%, #e0f2fe 25%, #e0f2fe 50%, #f0f9ff 50%, #f0f9ff 75%, #e0f2fe 75%, #e0f2fe 100%);
                    background-size: 20px 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #0ea5e9;
                    font-weight: bold;
                    font-size: 14px;
                  `;
                  fallbackDiv.textContent = 'QR Code';
                  e.currentTarget.parentNode?.appendChild(fallbackDiv);
                }}
              />
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ 
                fontSize: '16px', 
                fontWeight: '600',
                marginBottom: '8px',
                color: '#1a1a1a'
              }}>
                Быстрый доступ
              </h4>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                lineHeight: '1.5',
                margin: 0
              }}>
                Отсканируйте QR-код<br/>
                для входа с мобильного
              </p>
            </div>
          </div>
        </div>
      </Modal>
    );
  }
);