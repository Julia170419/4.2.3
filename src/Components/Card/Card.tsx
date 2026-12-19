import { Card, Text, Badge, Group } from '@mantine/core';
import { ActionButton } from '../../UI/Button/Button';
import type { ItemCardProps } from '../../types';
import { spaceColor, spaceLabels } from '../../types';
import { useTypedDispatch } from '../../hooks/redux';
import { openCard } from "../../reducers/CardSlice";
import { Link } from 'react-router-dom';
import style from './style.module.scss'

export function ItemCard ({
  id,
  title,
  salary,
  experience,
  employer,
  space,
  city,
  className
}: ItemCardProps) {
  const dispatch = useTypedDispatch();
  return (
    <Card shadow="sm" padding="lg" withBorder className={className}>
      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <Text fw={600} className={style.title}>{title}</Text>
        <span className={style.salary}>{salary} ₽</span>
        <span className={style.experience}>Опыт {experience}</span>
      </Group>

      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <span className={style.employer}>{employer}</span>
        <Badge className={style.badge}
  style={{
    '--custom-bg': spaceColor[space] 
  } as React.CSSProperties}>{spaceLabels[space]}</Badge>
        <p className={style.city}>{city}</p>
      </Group>
      
      <Link to={`/vacancies/${id}`}>
      <ActionButton text='Смотреть вакансию' className={style.btn} onClick={() =>
        dispatch(openCard({id,
  title,
  salary,
  experience,
  employer,
  space,
  city,
  className}))
      } /></Link>
    </Card>
  );
}