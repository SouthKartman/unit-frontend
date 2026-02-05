// widgets/student-lab-window/index.tsx
import { useForm } from "effector-forms";
import { useUnit } from "effector-react";
import { useLayoutEffect, useMemo } from "react";
import { Container, Row, Col, Card, Button, Badge, Alert, ProgressBar } from "react-bootstrap";
import { ILab, LogOutput, labsModel } from "@/entities/labs";
import * as studentWindowModel from "./model";

export interface StudentLabWindowProps {
  lab?: ILab;
}

export const StudentLabWindow: React.FC<StudentLabWindowProps> = ({ lab }) => {
  const form = useForm(studentWindowModel.$form);
  const testSend = useUnit(studentWindowModel.testSend);
  const labsResults = useUnit(labsModel.$labsTestResults);

  const data = useMemo(
    () => labsResults.find((l) => l.id === lab?.id),
    [labsResults, lab]
  );

  useLayoutEffect(() => {
    if (!lab) return;
    form.setForm(lab);
  }, [lab]);

  if (!lab) {
    return (

     <Card className="border-0 shadow-sm h-100 hover-lift" style={{ borderRadius: '12px' }}>
       <Card.Body className="p-4 text-center">
         <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3">
           <span style={{ fontSize: '24px', color: '#0ea5e9' }}>📚</span>
         </div>
         <h5 className="fw-bold mb-2">Выберите работу</h5>
         <p className="text-muted small">
           Выберите лабораторную работу из списка в боковой панели
         </p>
       </Card.Body>
     </Card>
    );
  }

  return (
    <Container fluid className="py-4 overflow-y-auto">
      {/* Заголовок */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex align-items-center gap-3 mb-3">
            <Badge bg="primary" className="fs-6 px-3 py-2">
              Лабораторная работа
            </Badge>
            <Badge bg="secondary" className="fs-6">
              ID: {lab.id}
            </Badge>
          </div>
          
          <h1 className="mb-3 fw-bold" style={{ color: '#1a1a1a' }}>
            {lab.name || "<Без названия>"}
          </h1>
          
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <Card.Title className="text-primary mb-3">
                📋 Задание
              </Card.Title>
              <Card.Text className="fs-5" style={{ lineHeight: '1.6', color: '#374151' }}>
                {lab.task || "<пусто>"}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Основной контент */}
      <Row className="g-4">
        {/* Левая колонка - редактор кода */}
        <Col lg={7}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom py-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-primary fs-4">Редактор кода </span>
                </div>
                <Badge bg="light" text="dark" className="px-3 py-2">
                  <span className="text-muted">Язык:</span> Python
                </Badge>
              </div>
            </Card.Header>
            
            <Card.Body className="p-0">
              <textarea
                placeholder="// Введите ваш код здесь..."
                value={form.fields.student_code.value}
                onChange={(e) => form.fields.student_code.onChange(e.target.value)}
                className="form-control border-0"
                style={{
                  height: '100%',
                  fontFamily: "'Fira Code', 'Consolas', monospace",
                  fontSize: '15px',
                  lineHeight: '1.5',
                  resize: 'none',
                  borderRadius: '0',
                  padding: '20px'
                }}
              />
            </Card.Body>
            
            <Card.Footer className="bg-light border-top py-3">
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  <span className="text-success">●</span> Подсказка: используйте Ctrl+Space для автодополнения
                </small>
                <Button 
                  variant="outline-secondary" 
                  size="sm"
                  onClick={() => form.fields.student_code.reset()}
                >
                  Очистить
                </Button>
              </div>
            </Card.Footer>
          </Card>
        </Col>

        {/* Правая колонка - результаты и управление */}
        <Col lg={5}>
          {/* Панель результатов */}
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-white border-bottom py-3">
              <div className="d-flex align-items-center gap-2">
                <span className="text-primary fs-4">Результаты проверки</span>

              </div>
            </Card.Header>
            
            <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {data ? (
                <div className="p-3 bg-light rounded">
                  <LogOutput data={data} className="border-0 bg-transparent p-0">
                    <div className="d-flex align-items-center gap-2 mb-3">
                      <span className="fs-5">🔍</span>
                      <h5 className="mb-0">Результат тестирования</h5>
                    </div>
                  </LogOutput>
                  
                  {/* Статус выполнения */}
                  <div className="mt-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Статус:</span>
                      <Badge bg={data.status === 'success' ? 'success' : 'danger'}>
                        {data.status === 'success' ? '✅ Успешно' : '❌ Ошибка'}
                      </Badge>
                    </div>
                    
                    {data.passedTests && data.totalTests && (
                      <>
                        <ProgressBar 
                          now={(data.passedTests / data.totalTests) * 100} 
                          variant={data.passedTests === data.totalTests ? 'success' : 'warning'}
                          className="mb-2"
                          style={{ height: '8px', borderRadius: '4px' }}
                        />
                        <div className="text-center small text-muted">
                          Пройдено тестов: {data.passedTests} из {data.totalTests}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <Alert variant="light" className="text-center py-4">
                  <span className="fs-1 d-block mb-3">📭</span>
                  <Alert.Heading>Результатов пока нет</Alert.Heading>
                  <p>Нажмите "Тестировать" для проверки вашего кода</p>
                </Alert>
              )}
            </Card.Body>
          </Card>

          {/* Панель кнопок действий */}
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h5 className="mb-4 fw-bold text-center" style={{ color: '#4b5563' }}>
                Действия с работой
              </h5>
              
              <div className="d-grid gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => form.submit()}
                  className="py-3 fw-bold d-flex align-items-center justify-content-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                    border: 'none',
                    fontSize: '16px'
                  }}
                >
                  <span className="fs-5">🧪</span>
                  Тестировать код
                </Button>
                
                <Button
                  variant="success"
                  size="lg"
                  onClick={testSend}
                  className="py-3 fw-bold d-flex align-items-center justify-content-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    border: 'none',
                    fontSize: '16px'
                  }}
                >
                  <span className="fs-5">✓</span>
                  Отправить на проверку
                </Button>
                
              </div>
              
              {/* Дополнительная информация */}
              {/* <div className="mt-4 pt-3 border-top">
                <div className="row text-center">
                  <div className="col-6">
                    <div className="text-muted small">Время на выполнение</div>
                    <div className="fw-bold">60 мин</div>
                  </div>
                  <div className="col-6">
                    <div className="text-muted small">Макс. оценка</div>
                    <div className="fw-bold">10 баллов</div>
                  </div>
                </div>
              </div> */}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Информация о системе */}
      <Row className="mt-4">
        <Col>
          <Card className="border-0 bg-light">
            <Card.Body className="py-3">
              <div className="d-flex align-items-center gap-3">
                <span className="fs-4">ℹ️</span>
                <div>
                  <h6 className="mb-1 fw-bold text-black">Система проверки кода</h6>
                  <p className="mb-0 small text-muted">
                    Ваш код будет проверен автоматически с использованием ИИ. 
                    Обратите внимание на стиль кода и соответствие требованиям задания.
                  </p>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};