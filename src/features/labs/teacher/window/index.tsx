// widgets/teacher-lab-window/index.tsx
import { useForm } from "effector-forms";
import { useLayoutEffect, useState } from "react";
import { 
  Container, Row, Col, Card, Button, Badge, Alert, 
  Form, Tabs, Tab, ProgressBar, Table 
} from "react-bootstrap";
import { ILab } from "@/entities/labs";
import * as TeacherLabWindowModel from "./model";

export interface TeacherLabWindowProps {
  lab?: ILab;
}

export const TeacherLabWindow: React.FC<TeacherLabWindowProps> = ({ lab }) => {
  const form = useForm(TeacherLabWindowModel.$form);
  const [activeTab, setActiveTab] = useState("edit");
  const [previewMode, setPreviewMode] = useState(false);

  // Моковые данные для статистики
  const [labStats] = useState({
    totalStudents: 45,
    completed: 32,
    averageScore: 7.8,
    bestScore: 9.5,
    worstScore: 4.2,
    commonErrors: [
      "Нет обработки ошибок",
      "Некорректный алгоритм",
      "Отсутствие комментариев"
    ]
  });

  useLayoutEffect(() => {
    if (!lab) return;
    form.setForm(lab);
  }, [lab]);

  if (!lab) {
    return (
      <Card className="border-0 shadow-sm h-100" style={{ borderRadius: '12px' }}>
        <Card.Body className="p-4 text-center d-flex flex-column justify-content-center">
          <div className="bg-purple bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center p-4 mb-4">
            <span style={{ fontSize: '32px', color: '#8b5cf6' }}>📝</span>
          </div>
          <h4 className="fw-bold mb-2 text-black">Выберите лабораторную</h4>
          <p className="text-muted">
            Выберите лабораторную работу из списка для редактирования и просмотра статистики
          </p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Container fluid className="py-4 overflow-scroll" >
      {/* Заголовок и вкладки */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div>
              <div className="d-flex align-items-center gap-3 mb-2">
                <h1 className="mb-0 fw-bold text-black">{lab.name || "<Без названия>"}</h1>
                <Badge bg="purple" className="fs-6 px-3 py-2" style={{ color: 'black' }}>
                  Режим преподавателя
                </Badge>
              </div>
              <div className="d-flex align-items-center gap-3">
                <Badge bg="light" text="dark" className="px-3 py-2">
                  ID: {lab.id.slice(0, 8)}...
                </Badge>
              </div>
            </div>
            
            <div className="d-flex gap-2">
              <Button 
                variant={previewMode ? "outline-primary" : "light"}
                onClick={() => setPreviewMode(!previewMode)}
                className="d-flex align-items-center gap-2"
              >
                {previewMode ? "Редактировать" : "Предпросмотр"}
              </Button>
              <Button 
                variant="primary"
                onClick={() => form.submit()}
                className="d-flex align-items-center gap-2 px-4"
                style={{ color: 'white' }}
              >
                Сохранить
              </Button>
            </div>
          </div>

          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k || "edit")}
            className="mb-3 border-bottom-0"
          >
            <Tab eventKey="edit" title="Редактирование" className="border-0">
              {/* Контент для редактирования */}
            </Tab>
          </Tabs>
        </Col>
      </Row>

      {/* Основной контент в зависимости от вкладки */}
      <Row>
        <Col>
          {activeTab === "edit" ? (
            previewMode ? (
              // Режим предпросмотра (как видит студент)
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-primary bg-opacity-10 border-bottom py-3">
                  <Card.Title className="text-primary mb-0">
                    📋 Задание (предпросмотр для студентов)
                  </Card.Title>
                </Card.Header>
                <Card.Body>
                  <div className="p-4 bg-light rounded mb-4">
                    <h5 className="fw-bold mb-3 text-black">Лабораторная работа: {lab.name}</h5>
                    <div className="fs-5" style={{ lineHeight: '1.8', color: '#374151' }}>
                      {form.fields.task.value || "<пусто>"}
                    </div>
                  </div>
                  
                  <Alert variant="info" className="d-flex align-items-start gap-3">
                    <div>
                      <Alert.Heading className="text-black">Информация о проверке</Alert.Heading>
                      <p className="mb-0 text-black">
                        Ваше решение будет проверено автоматически с использованием ИИ. 
                        Убедитесь, что код соответствует всем требованиям задания.
                      </p>
                    </div>
                  </Alert>
                </Card.Body>
              </Card>
            ) : (
              // Режим редактирования
              <Row className="g-4"> 
                <Col lg={8}>
                  <Card className="border-0 shadow-sm">
                    <Card.Header className="bg-white border-bottom py-3">
                      <Card.Title className="mb-0 text-black">
                        Основная информация
                      </Card.Title>
                    </Card.Header>
                    <Card.Body>
                      <Form.Group className="mb-4">
                        <Form.Label className="fw-bold text-black">Название лабораторной</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Лабораторная работа №1"
                          value={form.fields.name.value}
                          onChange={(e) => form.fields.name.onChange(e.target.value)}
                          className="py-3"
                          size="lg"
                          style={{ color: '#000' }}
                        />
                      </Form.Group>
                      
                      <Form.Group className="mb-4">
                        <Form.Label className="fw-bold text-black">
                          Задание
                        </Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={6}
                          placeholder="Подробно опишите задание для студентов..."
                          value={form.fields.task.value}
                          onChange={(e) => form.fields.task.onChange(e.target.value)}
                          className="py-3"
                          style={{ color: '#000' }}
                        />
                        <Form.Text className="text-muted">
                          Используйте Markdown для форматирования текста
                        </Form.Text>
                      </Form.Group>
                      
                      <Row className="g-3">
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label className="fw-bold text-black">Входные данные</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={4}
                              placeholder="Пример входных данных..."
                              value={form.fields.data_input.value}
                              onChange={(e) => form.fields.data_input.onChange(e.target.value)}
                              className="font-monospace"
                              style={{ color: '#000' }}
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label className="fw-bold text-black">Ожидаемый результат</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={4}
                              placeholder="Ожидаемый результат работы программы..."
                              value={form.fields.data_output.value}
                              onChange={(e) => form.fields.data_output.onChange(e.target.value)}
                              className="font-monospace"
                              style={{ color: '#000' }}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>
                
                <Col lg={4}>
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Header className="bg-white border-bottom py-3">
                      <Card.Title className="mb-0 text-black">
                        Настройки ИИ-проверки
                      </Card.Title>
                    </Card.Header>
                    <Card.Body>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-bold text-black">Комментарий для ИИ</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={5}
                          placeholder="Укажите критерии проверки для ИИ..."
                          value={form.fields.comment_for_ai.value}
                          onChange={(e) => form.fields.comment_for_ai.onChange(e.target.value)}
                          style={{ color: '#000' }}
                        />
                        <Form.Text className="text-muted">
                          Пример: "Проверьте эффективность алгоритма, наличие комментариев, обработку исключений"
                        </Form.Text>
                      </Form.Group>
                      
                      <div className="mt-4">
                        <h6 className="fw-bold mb-3 text-black">Быстрые шаблоны</h6>
                        <div className="d-flex flex-wrap gap-2">
                          <Button 
                            variant="outline-secondary" 
                            size="sm"
                            onClick={() => form.fields.comment_for_ai.onChange(
                              "Проверьте: \n• Корректность алгоритма \n• Наличие комментариев \n• Обработку ошибок \n• Оптимальность решения"
                            )}
                          >
                            Базовый шаблон
                          </Button>
                          <Button 
                            variant="outline-secondary" 
                            size="sm"
                            onClick={() => form.fields.comment_for_ai.onChange(
                              "Оцените: \n• Сложность алгоритма \n• Качество кода \n• Тестовое покрытие \n• Стиль программирования"
                            )}
                          >
                            Расширенный
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            )
          ) : activeTab === "stats" ? (
            // Вкладка статистики
            <Row className="g-4">
              <Col lg={8}>
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white border-bottom py-3">
                    <Card.Title className="mb-0 text-black">
                      Статистика выполнения
                    </Card.Title>
                  </Card.Header>
                  <Card.Body>
                    <Row className="g-4 mb-4">
                      <Col md={3}>
                        <Card className="border-0 bg-primary bg-opacity-10">
                          <Card.Body className="text-center">
                            <div className="fs-3 fw-bold text-black">{labStats.completed}</div>
                            <div className="text-muted">Выполнили</div>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={3}>
                        <Card className="border-0 bg-success bg-opacity-10">
                          <Card.Body className="text-center">
                            <div className="fs-3 fw-bold text-black">{labStats.averageScore}</div>
                            <div className="text-muted">Средний балл</div>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={3}>
                        <Card className="border-0 bg-warning bg-opacity-10">
                          <Card.Body className="text-center">
                            <div className="fs-3 fw-bold text-black">{labStats.bestScore}</div>
                            <div className="text-muted">Лучший результат</div>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={3}>
                        <Card className="border-0 bg-info bg-opacity-10">
                          <Card.Body className="text-center">
                            <div className="fs-3 fw-bold text-black">{labStats.worstScore}</div>
                            <div className="text-muted">Худший результат</div>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                    
                    <h5 className="fw-bold mb-3 text-black">Прогресс выполнения</h5>
                    <ProgressBar 
                      now={(labStats.completed / labStats.totalStudents) * 100} 
                      variant="success"
                      className="mb-4"
                      style={{ height: '10px', borderRadius: '5px' }}
                      label={`${labStats.completed}/${labStats.totalStudents}`}
                    />
                    
                    <h5 className="fw-bold mb-3 text-black">Распределение оценок</h5>
                    <div className="bg-light p-3 rounded">
                      <div className="text-center py-4 text-muted">
                        График распределения оценок
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col lg={4}>
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white border-bottom py-3">
                    <Card.Title className="mb-0 text-black">
                      Частые ошибки
                    </Card.Title>
                  </Card.Header>
                  <Card.Body>
                    <ul className="list-unstyled mb-0">
                      {labStats.commonErrors.map((error, index) => (
                        <li key={index} className="mb-2">
                          <div className="d-flex align-items-start gap-2">
                            <Badge bg="danger" className="mt-1" style={{ color: 'white' }}>!</Badge>
                            <span className="text-black">{error}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          ) : (
            // Вкладка решений студентов
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-bottom py-3">
                <Card.Title className="mb-0 text-black">
                  Решения студентов ({labStats.completed})
                </Card.Title>
              </Card.Header>
              <Card.Body>
                <Table hover responsive className="align-middle">
                  <thead>
                    <tr>
                      <th className="text-black">Студент</th>
                      <th className="text-black">Статус</th>
                      <th className="text-black">Оценка</th>
                      <th className="text-black">Дата сдачи</th>
                      <th className="text-black">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((student) => (
                      <tr key={student}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2">
                              <span className="text-primary">👤</span>
                            </div>
                            <div>
                              <div className="fw-bold text-black">Студент {student}</div>
                              <small className="text-muted">student{student}@edu.ru</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <Badge bg="success" className="px-3 py-2" style={{ color: 'white' }}>
                            Завершено
                          </Badge>
                        </td>
                        <td>
                          <div className="fw-bold text-black">8.5/10</div>
                        </td>
                        <td>
                          <div className="text-muted">12.11.2024</div>
                        </td>
                        <td>
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            className="d-flex align-items-center gap-1"
                          >
                            Просмотр
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <div className="text-muted">
                    Показано 5 из {labStats.completed} решений
                  </div>
                  <Button variant="outline-primary">
                    Показать все решения
                  </Button>
                </div>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {/* Панель быстрых действий */}
      <Row className="mt-4">
        <Col>
          <Card className="border-0 bg-light">
            <Card.Body className="py-3">
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-purple bg-opacity-10 rounded-circle p-2">
                    <span className="text-purple fs-4">👨‍🏫</span>
                  </div>
                  <div>
                    <h6 className="mb-1 fw-bold text-black">Панель преподавателя</h6>
                    <p className="mb-0 small text-muted">
                      Используйте эту панель для управления лабораторной работой и просмотра статистики
                    </p>
                  </div>
                </div>
                
                <div className="d-flex gap-2">
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    className="d-flex align-items-center gap-1"
                  >
                    Копировать задание
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};