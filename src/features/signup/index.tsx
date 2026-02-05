import React, { useEffect } from "react";
import { Modal } from "@/components/modal";
import { Input } from "@/components/fields/input";
import { useUnit } from "effector-react";
import { signUpModalModel } from "./model";
import { SubmitButton } from "@/components/fields/submit";
import { Checkbox } from "@/components/fields/checkbox";
import { TextButton } from "@/components/text-button";

export interface SignUpModalProps {
  open?: boolean;
  onChangeToLogin?: () => unknown;
}

export const SignUpModal: React.FC<SignUpModalProps> = React.memo(
  ({ open, onChangeToLogin }) => {
    const setName = useUnit(signUpModalModel.setName);
    const name = useUnit(signUpModalModel.$name);

    const toggleIsTeacher = useUnit(signUpModalModel.toggleIsTeacher);
    const isTeacher = useUnit(signUpModalModel.$isTeacher);

    const setEmail = useUnit(signUpModalModel.setEmail);
    const email = useUnit(signUpModalModel.$email);

    const setPass = useUnit(signUpModalModel.setPassword);
    const pass = useUnit(signUpModalModel.$password);

    const setConfPass = useUnit(signUpModalModel.setConfirmPassword);
    const confPass = useUnit(signUpModalModel.$confirmPassword);

    const submit = useUnit(signUpModalModel.submit);

    useEffect(() => {
      if (!open) return;

      const handleKeypress = (e: KeyboardEvent) => {
        if (!open) return;

        if (e.key === "Enter") {
          e.preventDefault();
          e.stopImmediatePropagation();
          submit();
        }
      };

      window.addEventListener("keypress", handleKeypress);

      return () => {
        window.removeEventListener("keypress", handleKeypress);
      };
    }, [open]);

    if (!open) return null;

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      submit();
    };

    return (
      <Modal 
        title="Регистрация" 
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
                Создать аккаунт
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                margin: 0
              }}>
                Присоединяйтесь к образовательной платформе
              </p>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <Input
                  placeholder="Ваше имя"
                  onChange={setName}
                  onClear={() => setName("")}
                  value={name}
                />
              </div>
              
              <div style={{ margin: '8px 0' }}>
                <Checkbox onInput={toggleIsTeacher} checked={isTeacher}>
                  <span style={{ fontSize: '14px', color: '#374151' }}>
                    Я преподаватель
                  </span><br></br>
                  <span style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
                    Получите доступ к созданию курсов и лабораторных работ
                  </span>
                </Checkbox>
              </div>
              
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
                  placeholder="Придумайте пароль"
                  onChange={setPass}
                  onClear={() => setPass("")}
                  value={pass}
                  type="password"
                />
              </div>
              
              <div>
                <Input
                  placeholder="Повторите пароль"
                  onChange={setConfPass}
                  onClear={() => setConfPass("")}
                  value={confPass}
                  type="password"
                />
              </div>
              
              <div style={{ 
                backgroundColor: '#f8fafc',
                padding: '12px 16px',
                borderRadius: '8px',
                marginTop: '8px'
              }}>
                <p style={{ 
                  fontSize: '12px', 
                  color: '#6b7280',
                  margin: 0,
                  lineHeight: '1.5'
                }}>
                  Пароль должен содержать минимум 8 символов, включая цифры и буквы
                </p>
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
                  Создать аккаунт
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
                  Уже есть аккаунт?
                </span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }} />
              </div>
              
              <TextButton 
                onClick={onChangeToLogin}
                style={{ 
                  width: '100%',
                  padding: '12px',
                  textAlign: 'center',
                  fontSize: '15px'
                }}
              >
                Войти в существующий аккаунт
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
            {/* QR код */}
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
              <img 
                src="/qr-code.png" 
                alt="QR Code для регистрации"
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
                Быстрая регистрация
              </h4>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                lineHeight: '1.5',
                margin: '0 0 16px 0'
              }}>
                Отсканируйте QR-код<br/>
                для регистрации на мобильном
              </p>
              
              {/* Преимущества */}
              <div style={{ 
                backgroundColor: '#f0f9ff',
                padding: '16px',
                borderRadius: '10px',
                marginTop: '16px',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ 
                    width: '24px',
                    height: '24px',
                    backgroundColor: '#0ea5e9',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    flexShrink: 0
                  }}>
                    ✓
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a' }}>
                      Бесплатно навсегда
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Полный доступ ко всем функциям
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ 
                    width: '24px',
                    height: '24px',
                    backgroundColor: '#0ea5e9',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    flexShrink: 0
                  }}>
                    ✓
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a' }}>
                      Безопасность данных
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Защита персональной информации
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    );
  }
);