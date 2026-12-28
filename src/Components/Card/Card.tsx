import { Card, Text, Badge, Group } from '@mantine/core';
import { ActionButton } from '../../UI/Button/Button';
import type { ItemCardProps } from '../../types';
import { spaceColor, spaceLabels } from '../../types';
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
  const town = city === 'Санкт-Петербург' ? 'petersburg' : 'moscow';
  return (
    <Card shadow="sm" withBorder className={className}>
      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <Text fw={600} className={style.title}>{title}</Text>
        <span className={style.salary}>{salary} ₽</span>
        <span className={style.experience}>Опыт {experience}</span>
      </Group>

      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <p className={style.employer}>{employer}</p>
        <Badge className={style.badge}
  style={{
    '--custom-bg': spaceColor[space] 
  } as React.CSSProperties}>{spaceLabels[space]}</Badge>
        <p className={style.city}>{city}</p>
      </Group>
      
      <Link to={`/vacancies/${town}/${id}`}>
      <ActionButton text='Смотреть вакансию' className={style.btn} /></Link>
    </Card>
  );
}