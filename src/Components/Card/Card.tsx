import { Card, Text, Badge, Group } from '@mantine/core';
import { ActionButton } from '../../UI/Button/Button';
import type { ItemCardProps } from '../../types';
import style from './style.module.scss'

export function ItemCard ({
  title,
  salary,
  experience,
  employer,
  space,
  city,
  className
}: ItemCardProps) {
  const spaceLabels: Record<string, string> = {
    office: 'ОФИС',
    hybrid: 'ГИБРИД',
    remote: 'МОЖНО УДАЛЁННО'
  }
  const spaceColor: Record<string, string> = {
    office: 'grey',
    hybrid: 'black',
    remote: 'rgba(54, 79, 199, 1)'
  }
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
      
      <ActionButton text='Смотреть вакансию' className={style.btn} />
    </Card>
  );
}