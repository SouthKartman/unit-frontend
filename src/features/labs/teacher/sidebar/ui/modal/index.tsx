import { useForm } from "effector-forms";
import { useState } from "react";
import { CreateLabButton, CreateLabModalStyled } from "./styled";
import { ModalProps } from "@/shared/components/modal";
import { Input } from "@/shared/components/fields/input";
import { Textarea } from "@/shared/components/fields/textarea";
import { teacherSidebarModel } from "../..";
import { styled } from "styled-components";

// Стили для улучшения внешнего вида
const ModalContent = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: calc(70vh - 120px);
  overflow-y: auto;
`;

const FieldGroup = styled.div`
  margin-bottom: 8px;
`;

const FieldLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const RequiredStar = styled.span`
  color: #ef4444;
  font-size: 16px;
`;

const ErrorText = styled.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  min-height: 18px;
`;

const FormHint = styled.div`
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
`;

const Divider = styled.div`
  height: 1px;
  background: #e5e7eb;
  margin: 8px 0;
`;

const PatternsSection = styled.div`
  margin-top: 8px;
`;

const PatternsLabel = styled.div`
  font-size: 13px;
  color: #4b5563;
  margin-bottom: 8px;
  font-weight: 500;
`;

const PatternsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
`;

const PatternButton = styled.button<{ $active?: boolean }>`
  padding: 8px 12px;
  background: ${({ $active }) => $active ? '#f3f4f6' : 'white'};
  border: 1px solid ${({ $active }) => $active ? '#8b5cf6' : '#d1d5db'};
  border-radius: 6px;
  font-size: 12px;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  white-space: normal;
  
  &:hover {
    background: #f9fafb;
    border-color: #9ca3af;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.2);
  }
`;

const ScrollHint = styled.div`
  text-align: center;
  font-size: 11px;
  color: #9ca3af;
  padding: 8px;
  background: #f9fafb;
  border-radius: 4px;
  margin-top: 4px;
  border: 1px dashed #d1d5db;
`;

// Паттерны для ИИ
const aiPatterns = [
  {
    id: 'basic_check',
    label: 'Базовая проверка',
    pattern: `1. Проверьте корректность алгоритма
2. Убедитесь в правильности вывода
3. Проверьте обработку крайних случаев
4. Оцените читаемость кода`
  },
  {
    id: 'performance',
    label: 'Оптимизация',
    pattern: `1. Проверьте временную сложность алгоритма
2. Проверьте использование памяти
3. Оцените эффективность решения
4. Проверьте наличие лишних операций`
  },
  {
    id: 'code_quality',
    label: 'Качество кода',
    pattern: `1. Проверьте соблюдение PEP8
2. Убедитесь в наличии комментариев
3. Проверьте именование переменных
4. Оцените модульность кода`
  },
  {
    id: 'error_handling',
    label: 'Обработка ошибок',
    pattern: `1. Проверьте обработку невалидных данных
2. Убедитесь в наличии валидации
3. Проверьте сообщения об ошибках
4. Оцените устойчивость к исключениям`
  },
  {
    id: 'edge_cases',
    label: 'Крайние случаи',
    pattern: `1. Проверьте пустые входные данные
2. Убедитесь в обработке больших чисел
3. Проверьте работу с граничными значениями
4. Оцените обработку особых случаев`
  },
  {
    id: 'security',
    label: 'Безопасность',
    pattern: `1. Проверьте наличие уязвимостей
2. Убедитесь в валидации пользовательского ввода
3. Проверьте использование безопасных функций
4. Оцените защиту от инъекций`
  }
];

export const CreateLabModal: React.FC<ModalProps> = ({ ...props }) => {
  const form = useForm(teacherSidebarModel.$createLabForm);
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);

  const handlePatternSelect = (pattern: string) => {
    const currentText = form.fields.comment_for_ai.value;
    const newText = currentText 
      ? `${currentText}\n\n${pattern}` 
      : pattern;
    form.fields.comment_for_ai.onChange(newText);
    setSelectedPattern(pattern);
    
    // Сброс выбора через 1 секунду для обратной связи
    setTimeout(() => setSelectedPattern(null), 1000);
  };

  return (
    <CreateLabModalStyled 
      title="Создание лабораторной работы" 
      {...props}
      style={{
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <ModalContent>
        <ScrollHint>↓ Прокрутите вниз, чтобы увидеть все поля ↓</ScrollHint>

        <FieldGroup>
          <FieldLabel>
            Название лабораторной
            <RequiredStar>*</RequiredStar>
          </FieldLabel>
          <Input
            placeholder="Введите название лабораторной работы..."
            value={form.fields.name.value}
            onChange={form.fields.name.onChange}
            onClear={form.fields.name.reset}
          />
          <ErrorText>
            {form.fields.name.errors.map((e) => e.errorText || "").join(", ")}
          </ErrorText>
        </FieldGroup>

        <FieldGroup>
          <FieldLabel>Текст задания</FieldLabel>
          <Textarea
            placeholder="Опишите задание для студентов..."
            value={form.fields.task.value}
            onChange={form.fields.task.onChange}
            onClear={form.fields.task.reset}
            rows={3}
          />
          <ErrorText>
            {form.fields.task.errors.map((e) => e.errorText || "").join(", ")}
          </ErrorText>
          <FormHint>Опишите задание максимально подробно, можно с примерами</FormHint>
        </FieldGroup>

        <Divider />

        <FieldGroup>
          <FieldLabel>
            Входные данные для тестирования
            <RequiredStar>*</RequiredStar>
          </FieldLabel>
          <Textarea
            placeholder="Пример входных данных..."
            value={form.fields.data_input.value}
            onChange={form.fields.data_input.onChange}
            onClear={form.fields.data_input.reset}
            rows={2}
          />
          <ErrorText>
            {form.fields.data_input.errors.map((e) => e.errorText || "").join(", ")}
          </ErrorText>
          <FormHint>Пример: [1, 2, 3, 4, 5] или {"{'name': 'John'}"}</FormHint>
        </FieldGroup>

        <FieldGroup>
          <FieldLabel>
            Ожидаемый результат
            <RequiredStar>*</RequiredStar>
          </FieldLabel>
          <Textarea
            placeholder="Ожидаемый результат работы..."
            value={form.fields.data_output.value}
            onChange={form.fields.data_output.onChange}
            onClear={form.fields.data_output.reset}
            rows={2}
          />
          <ErrorText>
            {form.fields.data_output.errors.map((e) => e.errorText || "").join(", ")}
          </ErrorText>
          <FormHint>Пример: 15 или {"{'name': 'John', 'age': 25}"}</FormHint>
        </FieldGroup>

        <Divider />

        <FieldGroup>
          <FieldLabel>
            Инструкции для ИИ-проверки
            <RequiredStar>*</RequiredStar>
          </FieldLabel>
          <Textarea
            placeholder="Укажите критерии проверки для ИИ..."
            value={form.fields.comment_for_ai.value}
            onChange={form.fields.comment_for_ai.onChange}
            onClear={form.fields.comment_for_ai.reset}
            rows={4}
          />
          <ErrorText>
            {form.fields.comment_for_ai.errors.map((e) => e.errorText || "").join(", ")}
          </ErrorText>
          <FormHint>
            Укажите, как ИИ должен проверять решение. Можно использовать шаблоны ниже:
          </FormHint>

          <PatternsSection>
            <PatternsLabel>Быстрые шаблоны для ИИ:</PatternsLabel>
            <PatternsGrid>
              {aiPatterns.map((pattern) => (
                <PatternButton
                  key={pattern.id}
                  $active={selectedPattern === pattern.pattern}
                  onClick={() => handlePatternSelect(pattern.pattern)}
                  type="button"
                >
                  {pattern.label}
                </PatternButton>
              ))}
            </PatternsGrid>
          </PatternsSection>
        </FieldGroup>
      </ModalContent>

      <div style={{ 
        padding: '16px 20px', 
        borderTop: '1px solid #e5e7eb',
        background: '#f9fafb'
      }}>
        <CreateLabButton 
          onClick={() => form.submit()}
          disabled={!form.isValid}
        >
          Создать лабораторную работу
        </CreateLabButton>
      </div>
    </CreateLabModalStyled>
  );
};