// widgets/student-sidebar/index.tsx
import { useUnit } from "effector-react";
import { useNavigate } from "@/entities/router";
import { labsModel } from "@/entities/labs";
import { subjectModel } from "@/entities/subject";
import { Card, ListGroup, Badge } from "react-bootstrap";

export const StudentSidebar = () => {
  const labs = useUnit(labsModel.$labsForCurrentSubject);
  const subject = useUnit(subjectModel.$subject);
  const navigate = useNavigate();

  return (
    <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
      <Card.Header className="py-4" style={{ 
        background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
        color: 'white',
        borderTopLeftRadius: '12px',
        borderTopRightRadius: '12px'
      }}>
        <div className="d-flex align-items-center gap-3">
          <div className="bg-white rounded-circle d-flex align-items-center justify-content-center"
               style={{ width: '48px', height: '48px' }}>
            <span className="text-primary fs-4">📚</span>
          </div>
          <div>
            <Card.Title className="mb-1 fw-bold">{subject?.name}</Card.Title>
            <Card.Subtitle className="opacity-75">
              {subject?.code || 'Курс'}
            </Card.Subtitle>
          </div>
        </div>
      </Card.Header>
      
      <Card.Body className="p-0" style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
        <ListGroup variant="flush">
          <ListGroup.Item className="border-bottom py-3 px-4 bg-light">
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold text-muted">Лабораторные работы</span>
              <Badge bg="primary" pill>
                {labs.length}
              </Badge>
            </div>
          </ListGroup.Item>
          
          {labs.map(({ id, name, status }, index) => (
            <ListGroup.Item 
              key={id}
              action
              onClick={() => navigate({ direction: "lab", id })}
              className="py-3 px-4 border-bottom"
              style={{ 
                cursor: 'pointer',
                borderLeft: '4px solid transparent',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderLeftColor = '#0ea5e9';
                e.currentTarget.style.backgroundColor = '#f8fafc';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderLeftColor = 'transparent';
                e.currentTarget.style.backgroundColor = '';
              }}
            >
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center"
                       style={{ width: '36px', height: '36px' }}>
                    <span className="text-primary">#{index + 1}</span>
                  </div>
                  <div>
                    <div className="fw-medium text-body">{name}</div>
                    <small className="text-muted">ID: {id.slice(0, 8)}...</small>
                  </div>
                </div>
                
                {status && (
                  <Badge 
                    bg={status === 'completed' ? 'success' : 
                        status === 'in-progress' ? 'warning' : 'secondary'}
                    className="px-3 py-2"
                  >
                    {status === 'completed' ? '✅' : 
                     status === 'in-progress' ? '⏳' : '📝'}
                  </Badge>
                )}
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
      
      <Card.Footer className="bg-light border-top py-3">
        <div className="text-center">
          <small className="text-muted">
            Выбрано: {labs.length} работ • Обновлено только что
          </small>
        </div>
      </Card.Footer>
    </Card>
  );
};