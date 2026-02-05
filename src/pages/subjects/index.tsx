// pages/subjects/ui/index.tsx (обновленная страница)
import { useState, useLayoutEffect } from "react";
import { useUnit } from "effector-react";
import { useNavigate } from "react-router";
import * as S from "./styled";
import { SubjectCard, subjectModel } from "@/entities/subject";
import { CreateSubjectModal, subjectModalModel } from "@/features/subjects";
import { authModel } from "@/entities/auth";
// import { FaFilter, FaSearch, FaBook, FaCode, FaDatabase, FaRobot, FaGraduationCap } from "react-icons/fa";

// Иконки для разных предметов


// Цвета для иконок
const getIconColor = (subjectName: string) => {
  const colors = ["blue", "green", "purple", "orange", "gray"] as const;
  const index = subjectName.length % colors.length;
  return colors[index];
};

export const SubjectsPageUI = () => {
  const user = useUnit(authModel.$user);
  const [subjects, getSubjects] = useUnit([
    subjectModel.$subjects,
    subjectModel.getSubjectsFx,
  ]);
  const [createModalOpen, setSubjectModalOpen] = useUnit([
    subjectModalModel.$createSubjectModalOpen,
    subjectModalModel.setSubjectModalOpen,
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const navigate = useNavigate();

  useLayoutEffect(() => {
    getSubjects();
  }, []);

  // Фильтрация предметов по поиску
  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Статистика для преподавателя
  const totalSubjects = subjects.length;
  const totalLabs = subjects.reduce((sum, subject) => sum + (subject.labs_count || 0), 0);
  const totalStudents = subjects.reduce((sum, subject) => sum + (subject.students_count || 0), 0);


  return (
    <S.SubjectsPageWrapper>
      <S.SubjectsPageContainer>
        <CreateSubjectModal
          open={createModalOpen}
          onClose={() => setSubjectModalOpen(false)}
        />
        
        <S.PageHeader>
          <S.HeaderContent>
            <S.PageTitle>Мои предметы</S.PageTitle>
            <S.PageSubtitle>
              {user?.is_teacher 
                ? "Управляйте своими курсами и лабораторными работами" 
                : "Выберите предмет для выполнения лабораторных работ"}
            </S.PageSubtitle>
          </S.HeaderContent>
          
          <S.HeaderActions>
            {user?.is_teacher && (
              <>
                <S.FilterContainer>
                  <S.SearchInput className="text-black"
                    placeholder="Поиск предметов..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </S.FilterContainer>
                
                <S.ViewToggle>
                  <S.ViewButton 
                    $active={viewMode === "grid"}
                    onClick={() => setViewMode("grid")}
                  >
                    Сетка
                  </S.ViewButton>
                  {/* <S.ViewButton 
                    $active={viewMode === "list"}
                    onClick={() => setViewMode("list")}
                  >
                    Список
                  </S.ViewButton> */}
                </S.ViewToggle>
                
                <S.CreateSubjectButton onClick={() => setSubjectModalOpen(true)}>
                  Создать предмет
                </S.CreateSubjectButton>
              </>
            )}
          </S.HeaderActions>
        </S.PageHeader>


        {filteredSubjects.length > 0 ? (
          <S.SubjectsGrid>
            {filteredSubjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                onClick={() => navigate(`/subject/${subject.id}`)}
                iconColor={getIconColor(subject.name)}
                variant={user?.is_teacher ? "teacher" : "student"}
                description={subject.description || "Изучение программирования и алгоритмов с ИИ-проверкой"}
                stats={{
                  labs: subject.labs_count || 0,
                  students: subject.students_count || 0,
                  completed: subject.completed_labs || 0,
                }}
                teacher={{
                  name: subject.teacher_name || "Преподаватель",
                }}
                updatedAt={subject.updated_at ? 
                  new Date(subject.updated_at).toLocaleDateString('ru-RU') : 
                  "Недавно"
                }
                badge={user?.is_teacher ? "Преподаватель" : "Студент"}
                badgeType={user?.is_teacher ? "teacher" : "student"}
              >
                {subject.name}
              </SubjectCard>
            ))}
          </S.SubjectsGrid>
        ) : (
          <S.EmptyState>
            <S.EmptyStateTitle>
              {searchQuery ? "Предметы не найдены" : "Нет предметов"}
            </S.EmptyStateTitle>
            <S.EmptyStateDescription>
              {searchQuery
                ? "Попробуйте изменить поисковый запрос или создайте новый предмет"
                : user?.is_teacher
                  ? "Создайте свой первый предмет и добавьте лабораторные работы с ИИ-проверкой"
                  : "Вам ещё не назначили предметы. Обратитесь к преподавателю."}
            </S.EmptyStateDescription>
            {user?.is_teacher && (
              <S.CreateSubjectButton onClick={() => setSubjectModalOpen(true)}>
                Создать первый предмет
              </S.CreateSubjectButton>
            )}
          </S.EmptyState>
        )}
      </S.SubjectsPageContainer>
    </S.SubjectsPageWrapper>
  );
};