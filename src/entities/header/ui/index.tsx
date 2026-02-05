// widgets/header/index.tsx
import { useNavigate } from "react-router";
import { Container, Navbar, Nav, Button, Dropdown } from "react-bootstrap";
import { useUnit } from "effector-react";
import { authModel } from "@/entities/auth";

export const Header = () => {
  const user = useUnit(authModel.$user);
  const signOut = useUnit(authModel.signOutFx);
  const navigate = useNavigate();

  // Получаем инициалы для аватара
  const getUserInitials = () => {
    if (user?.email) {
      return user.email.slice(0, 2).toUpperCase();
    }
    return "U";
  };

  // Имя пользователя для отображения
  const getUserDisplayName = () => {
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return user?.id || "Пользователь";
  };

  return (
    <Navbar 
      bg="white" 
      expand="lg" 
      sticky="top" 
      className="border-bottom shadow-sm py-2"
      style={{ minHeight: '64px' }}
    >
      <Container fluid>
        {/* Логотип и бренд */}
        <Navbar.Brand 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
          className="d-flex align-items-center gap-2"
          style={{ cursor: 'pointer' }}
        >
          {/* <div 
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ 
              width: '36px', 
              height: '36px', 
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            U
          </div> */}
          <img style={{
              width: '60%', 
              height: '60px', 
              fontSize: '16px',
              fontWeight: 'bold'
          }} 
          src="../../../../public/Logo.svg" alt="" />
          <span 
            className="fw-bold"
            style={{ fontSize: '10px', color: '#1a1a1a4b' }}
          >
            Dev. by XDesigns Des. by NonPhix for love
          </span>
        </Navbar.Brand>

        {/* Кнопка для мобильного меню */}
        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav">

          <Nav className="mx-3">
            <Nav.Link 
              onClick={() => navigate("/")}
              className="fw-medium mx-2"
              style={{ 
                position: 'relative',
                textDecoration: 'none',
                color: '#4a5568'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#1a1a1a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#4a5568';
              }}
            >
              {/* Главная */}
            </Nav.Link>
          </Nav>

          {/* Правая часть - пользовательские элементы */}
          <div 
            className="d-flex align-items-center"
            style={{ gap: '12px', marginLeft: 'auto' }}
          >


            {/* Уведомления */}
            {user?.id && (
              // <Button 
              //   variant="light" 
              //   className="position-relative rounded-circle d-flex align-items-center justify-content-center p-0 border-0"
              //   style={{ 
              //     width: '40px', 
              //     height: '40px',
              //     backgroundColor: '#f9fafb'
              //   }}
              //   onMouseEnter={(e) => {
              //     e.currentTarget.style.backgroundColor = '#f3f4f6';
              //   }}
              //   onMouseLeave={(e) => {
              //     e.currentTarget.style.backgroundColor = '#f9fafb';
              //   }}
              // >
              //   <span style={{ fontSize: '18px' }}>🔔</span>
              //   <span 
              //     className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
              //     style={{ 
              //       backgroundColor: '#ef4444',
              //       fontSize: '10px', 
              //       padding: '2px 5px',
              //       minWidth: '16px'
              //     }}
              //   >
              //     3
              //   </span>
              // </Button>
              <div/ >
            )}

            {/* Профиль пользователя */}
            {user?.id ? (
              <Dropdown align="end">
                <Dropdown.Toggle 
                  variant="light" 
                  className="d-flex align-items-center gap-2 border-0 p-1"
                  id="dropdown-user"
                  style={{ 
                    backgroundColor: 'transparent',
                    minWidth: 'auto'
                  }}
                >
                  <div 
                    className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      fontSize: '14px',
                      fontWeight: '600'
                    }}
                  >
                    {getUserInitials()}
                  </div>
                  <div className="d-none d-md-block text-start">
                    <div 
                      className="small fw-medium"
                      style={{ 
                        fontSize: '14px',
                        color: '#1a1a1a',
                        lineHeight: '1.2'
                      }}
                    >
                      {getUserDisplayName()}
                    </div>
                    <div 
                      className="x-small"
                      style={{ 
                        fontSize: '12px',
                        color: '#6b7280',
                        lineHeight: '1.2'
                      }}
                    >
                      {user?.email || 'Пользователь'}
                    </div>
                  </div>
                </Dropdown.Toggle>

                <Dropdown.Menu 
                  className="shadow border-0 mt-2"
                  style={{ 
                    minWidth: '200px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                >
                  {/* <Dropdown.Item 
                    href="/theme"
                    className="d-flex align-items-center gap-2 py-2"
                    style={{ 
                      fontSize: '14px',
                      color: '#374151'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                    }}
                  >
                    <span style={{ width: '20px', textAlign: 'center' }}>🌙</span>
                    Темная тема
                  </Dropdown.Item> */}

                  {/* <Dropdown.Item 
                    href="/settings"
                    className="d-flex align-items-center gap-2 py-2"
                    style={{ 
                      fontSize: '14px',
                      color: '#374151'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                    }}
                  >
                    <span style={{ width: '20px', textAlign: 'center' }}>⚙️</span>
                    Настройки
                  </Dropdown.Item> */}
                  {/* <Dropdown.Divider style={{ margin: '8px 0' }} /> */}
                  <Dropdown.Item 
                    onClick={signOut}
                    className="d-flex align-items-center gap-2 py-2"
                    style={{ 
                      fontSize: '14px',
                      color: '#dc2626'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#fef2f2';
                    }}
                  >
                    <span style={{ width: '20px', textAlign: 'center' }}>🚪</span>
                    Выйти
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              // Если пользователь не авторизован
              <div></div>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};