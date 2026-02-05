// entities/subject/ui/index.tsx (обновленный компонент карточки)
import { PropsWithChildren } from "react";
import * as S from "./styled";
import { IconType } from "react-icons";

export interface SubjectCardProps extends PropsWithChildren {
  onClick?: () => unknown;
  description?: string;
  icon?: IconType | React.ReactNode;
  iconColor?: "blue" | "green" | "purple" | "orange" | "gray";
  variant?: "default" | "teacher" | "student";
  stats?: {
    labs?: number;
    students?: number;
    completed?: number;
  };
  teacher?: {
    name: string;
    avatar?: string;
  };
  updatedAt?: string;
  badge?: string;
  badgeType?: "teacher" | "student" | "default";
  className?: string;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  onClick,
  children,
  description,
  icon: Icon,
  iconColor = "blue",
  variant = "default",
  stats,
  teacher,
  updatedAt,
  badge,
  badgeType = "default",
  className,
}) => {
  return (
    <S.SubjectCardStyled
      onClick={onClick}
      $variant={variant}
      className={className}
    >
      <S.CardHeader>
        <S.CardTitle>{children}</S.CardTitle>
        
        {Icon && (
          <S.SubjectIcon $color={iconColor}>
            {typeof Icon === "function" ? <Icon /> : Icon}
          </S.SubjectIcon>
        )}
      </S.CardHeader>
      
      {description && (
        <S.CardDescription>{description}</S.CardDescription>
      )}
      
      {badge && (
        <S.CardBadge $type={badgeType}>{badge}</S.CardBadge>
      )}
      
      
      {(teacher || updatedAt) && (
        <S.CardFooter>
          {teacher && (
            <S.TeacherInfo>
              <S.TeacherAvatar>
                {teacher.avatar ? (
                  <img src={teacher.avatar} alt={teacher.name} />
                ) : (
                  teacher.name.charAt(0)
                )}
              </S.TeacherAvatar>
              <S.TeacherName>{teacher.name}</S.TeacherName>
            </S.TeacherInfo>
          )}
          
          {updatedAt && (
            <S.UpdatedAt>Обновлено {updatedAt}</S.UpdatedAt>
          )}
        </S.CardFooter>
      )}
    </S.SubjectCardStyled>
  );
};