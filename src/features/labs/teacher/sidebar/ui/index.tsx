// widgets/teacher-sidebar/index.tsx
import { useUnit } from "effector-react";
import { 
  TeacherSidebarAddLab, 
  TeacherSidebarItemDeleteButton,
  LabCard,
  LabCardHeader,
  LabNumber,
  LabTitle,
  LabCardContent,
  LabId,
  LabCardFooter,
  LabStatus,
} from "./styled";
import {
  SidebarHeading,
  SidebarScrollbar,
  SidebarStyled,
} from "../../../styled";
import { CreateLabModal } from "./modal";
import { useNavigate } from "@/entities/router";
import { labsModel } from "@/entities/labs";
import { subjectModel } from "@/entities/subject";
import { teacherSidebarModel } from "../model";
import { useState } from "react";

export const TeacherSidebar = () => {
  const labs = useUnit(labsModel.$labsForCurrentSubject);
  const subject = useUnit(subjectModel.$subject);

  const [isModalOpen, toggleModalOpen] = useUnit([
    teacherSidebarModel.$createLabModalOpen,
    teacherSidebarModel.toggleLabModelOpen,
  ]);

  const deleteLab = useUnit(labsModel.deleteLabFx);
  const navigate = useNavigate();
  
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [hoveredLab, setHoveredLab] = useState<string | null>(null);

  const handleDeleteClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (deleteConfirm === id) {
      deleteLab(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  // Генерируем демо-статистику
  const generateStats = (index: number) => {
    const baseStudents = 25;
    const baseSubmissions = 18;
    const baseScore = 8.2;
    
    return {
      students: baseStudents + (index * 3),
      submissions: baseSubmissions + (index * 2),
      score: (baseScore + (index * 0.2)).toFixed(1)
    };
  };


  return (
    <SidebarStyled $isTeacher>
      <CreateLabModal
        open={isModalOpen}
        onClose={() => toggleModalOpen(false)}
      />
      
      <SidebarHeading>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#1e293b', fontWeight: '600' }}>{subject?.name}</span>
          <div style={{
            padding: '3px 8px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0a58ca, #0a58ca)',
            color: 'white',
            fontSize: '10px',
            fontWeight: '600',
            letterSpacing: '0.02em',
            boxShadow: '0 1px 3px rgba(139, 92, 246, 0.2)'
          }}>
            Преподаватель
          </div>
        </div>
      </SidebarHeading>
      
      <TeacherSidebarAddLab onClick={() => toggleModalOpen(true)}>
        Создать лабораторную
      </TeacherSidebarAddLab>
      
      <SidebarHeading>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#1e293b', fontWeight: '600' }}>Лабораторные работы</span>
          <div style={{
            borderRadius: '12px',
            background: '#f8fafc',
            color: '#64748b',
            fontSize: '14px',
            fontWeight: '500',
            textAlign: 'center',
            padding: '20px',
            display: 'flex',
            border: '1px solid #f1f5f9'
          }}>
            {labs.length} {labs.length === 1 ? 'работа' : labs.length < 5 ? 'работы' : 'работ'}
          </div>
        </div>
      </SidebarHeading>
      
      <SidebarScrollbar>
        {labs.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '48px 24px',
            color: '#64748b'
          }}>
            <div style={{ 
              width: '64px',
              height: '64px',
              margin: '0 auto 16px',
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(139, 92, 246, 0.05))',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              📝
            </div>
            <h4 style={{ 
              fontSize: '15px',
              fontWeight: '600',
              color: '#334155',
              marginBottom: '8px'
            }}>
              Нет лабораторных работ
            </h4>
            <p style={{ 
              fontSize: '13px',
              lineHeight: '1.5',
              maxWidth: '200px',
              margin: '0 auto',
              color: "#000",
            }}>
              Создайте первую лабораторную работу для этого предмета
            </p>
          </div>
        ) : (
          labs.map(({ id, name }, index) => {
            const isHovered = hoveredLab === id;
            
            return (
              <LabCard 
                key={id}
                $isTeacher
                onClick={() => navigate({ direction: "lab", id })}
                onMouseEnter={() => setHoveredLab(id)}
                onMouseLeave={() => setHoveredLab(null)}
              >
                <LabCardHeader>
                  <LabNumber>#{index + 1}</LabNumber>
                  <LabTitle>{name}</LabTitle>
                  
                  <div style={{ position: 'relative' }}>
                    <TeacherSidebarItemDeleteButton 
                      onClick={(e) => handleDeleteClick(id, e)}
                      style={{
                        background: deleteConfirm === id 
                          ? 'rgba(239, 68, 68, 0.2)' 
                          : undefined,
                        color: deleteConfirm === id ? 'white' : undefined,
                      }}
                    >
                      {deleteConfirm === id && (
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M13.78 4.22a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"/>
                        </svg>
                      )}
                    </TeacherSidebarItemDeleteButton>
                    
                    {deleteConfirm === id && (
                      <div style={{
                        position: 'absolute',
                        top: '100%',
                        right: 0,
                        marginTop: '6px',
                        background: '#ef4444',
                        color: 'white',
                        padding: '6px 10px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontWeight: '500',
                        whiteSpace: 'nowrap',
                        zIndex: 100,
                        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)',
                        animation: 'fadeIn 0.2s ease'
                      }}>
                        Подтвердите удаление
                      </div>
                    )}
                  </div>
                </LabCardHeader>
                
                <LabCardContent>
                  
                  <LabId>ID: {id.slice(0, 6)}</LabId>
                </LabCardContent>
                
                <LabCardFooter>
                  <LabStatus>Активна</LabStatus>
                </LabCardFooter>
                
                {/* Индикатор загрузки при наведении */}
                {isHovered && (
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, #0a58ca, #0a58ca)',
                    animation: 'slideIn 0.3s ease'
                  }} />
                )}
              </LabCard>
            );
          })
        )}
      </SidebarScrollbar>
      
     
      
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes slideIn {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
        `}
      </style>
    </SidebarStyled>
  );
};